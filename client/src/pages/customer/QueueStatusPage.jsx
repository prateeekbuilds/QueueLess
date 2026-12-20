import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  Clock,
  Users,
  Bell,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  RefreshCw,
  Sparkles,
  LogOut,
} from 'lucide-react';
import queueService from '../../services/queue.service';
import { useSocket } from '../../context/SocketContext';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import Alert from '../../components/common/Alert';
import Modal from '../../components/common/Modal';
import Spinner from '../../components/common/Spinner';
import Logo from '../../components/common/Logo';
import useTurnAlerts from '../../hooks/useTurnAlerts';

// Page frame. Kept at module level so it is not re-created on every render.
function Shell({ children }) {
  return (
    <div className="min-h-screen bg-dots bg-gray-50 flex flex-col p-4 sm:p-6" style={{ '--ticket-bg': '#FAF8F3' }}>
      {children}
    </div>
  );
}

export default function QueueStatusPage() {
  const { queueId, entryId } = useParams();
  const navigate = useNavigate();
  const { socket, isConnected } = useSocket();

  const [entry, setEntry] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');
  const [leaveModalOpen, setLeaveModalOpen] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [leaveError, setLeaveError] = useState('');

  // Fetch entry status
  const fetchEntry = useCallback(
    async (isManual = false) => {
      try {
        if (isManual) setRefreshing(true);
        const res = await queueService.getEntryStatus(entryId);
        const data = res?.data?.entry || res?.data || res;
        setEntry(data);
        setError('');
      } catch (err) {
        setError(err.message || 'Unable to fetch token status.');
      } finally {
        setLoading(false);
        if (isManual) setRefreshing(false);
      }
    },
    [entryId]
  );

  // Initial fetch
  useEffect(() => {
    fetchEntry();
  }, [fetchEntry]);

  // Real-time socket listeners
  useEffect(() => {
    if (!socket || !queueId) return;

    socket.emit('join-queue-room', queueId);

    const handleUpdate = () => {
      fetchEntry();
    };

    socket.on('queue:updated', handleUpdate);
    socket.on('entry:updated', handleUpdate);
    socket.on('connect', handleUpdate); // refetch after a dropped connection

    return () => {
      socket.emit('leave-queue-room', queueId);
      socket.off('queue:updated', handleUpdate);
      socket.off('entry:updated', handleUpdate);
      socket.off('connect', handleUpdate);
    };
  }, [socket, queueId, fetchEntry]);

  // Browser notification + vibration when the token is called / nearly up
  const alerts = useTurnAlerts(entry);

  // Leave queue action
  const handleLeaveQueue = async () => {
    try {
      setLeaving(true);
      setLeaveError('');
      await queueService.leaveQueue(entryId);
      localStorage.removeItem(`queueless_entry_${queueId}`);
      setLeaveModalOpen(false);
      await fetchEntry();
    } catch (err) {
      setLeaveError(err.message || 'Failed to leave the queue');
    } finally {
      setLeaving(false);
    }
  };

  if (loading) {
    return (
      <Shell>
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <Spinner size="lg" className="text-brand-500 mb-3" />
            <p className="text-sm font-semibold text-gray-600">Fetching your live token...</p>
          </div>
        </div>
      </Shell>
    );
  }

  if (error && !entry) {
    return (
      <Shell>
        <div className="flex-1 flex items-center justify-center">
          <div className="max-w-md w-full bg-white rounded-3xl p-8 border-2 border-gray-900 shadow-pop text-center">
            <AlertTriangle className="w-12 h-12 text-rose-500 mx-auto mb-4" />
            <h2 className="text-2xl font-extrabold text-gray-900">Can't load this token</h2>
            <p className="text-sm text-gray-600 mt-2">{error}</p>
            <div className="mt-6 flex gap-3">
              <Button variant="secondary" className="w-full" onClick={() => fetchEntry(true)}>
                Retry
              </Button>
              <Link to={`/queue/${queueId}/join`} className="w-full">
                <Button variant="primary" className="w-full">
                  Join again
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </Shell>
    );
  }

  const status = entry?.status || 'WAITING';
  const isWaiting = status === 'WAITING';
  const isCalled = status === 'CALLED';
  const isServing = status === 'SERVING';
  const isServed = status === 'SERVED';
  const isSkipped = status === 'SKIPPED';
  const isCancelled = status === 'CANCELLED';

  const businessName = entry?.queue?.business?.name || 'Business';
  const queueName = entry?.queue?.name || 'General Queue';

  const ahead = entry.peopleAhead ?? 0;
  const dotCount = Math.min(ahead, 8);
  const extraAhead = ahead - dotCount;

  const statusLabel = {
    WAITING: 'Waiting',
    CALLED: 'Called',
    SERVING: 'Being served',
    SERVED: 'Done',
    SKIPPED: 'Skipped',
    CANCELLED: 'Left queue',
  }[status] || status;

  return (
    <Shell>
      <div className="max-w-md w-full mx-auto space-y-5 flex-1">
        {/* Top bar */}
        <div className="flex items-center justify-between">
          <Logo markClass="w-8 h-8" textClass="text-gray-900 text-lg" />
          <button
            onClick={() => fetchEntry(true)}
            disabled={refreshing}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold text-gray-900 bg-white border-2 border-gray-900 hover:bg-gray-100 active:scale-95 transition-all"
          >
            <RefreshCw className={`w-3 h-3 ${refreshing ? 'animate-spin' : ''}`} />
            <span>{refreshing ? 'Syncing' : 'Refresh'}</span>
          </button>
        </div>

        {/* Alerts opt-in */}
        {alerts.canAsk && entry.status === 'WAITING' && (
          <button
            onClick={alerts.enable}
            className="w-full flex items-center justify-center gap-2 rounded-2xl border-2 border-gray-900 bg-signal-400 px-4 py-3.5 text-sm font-bold text-gray-900 shadow-pop-sm hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none transition-all"
          >
            <Bell className="w-4 h-4" />
            Buzz me when it's almost my turn
          </button>
        )}

        {/* CALLED */}
        {isCalled && (
          <div className="relative overflow-hidden rounded-3xl border-2 border-gray-900 bg-brand-500 p-7 text-center text-white shadow-pop">
            <div className="relative mx-auto mb-3 w-14 h-14">
              <span className="absolute inset-0 rounded-full bg-white/40 animate-ring" />
              <span className="relative flex w-14 h-14 items-center justify-center rounded-full bg-white text-brand-600">
                <Bell className="w-7 h-7 animate-wiggle" />
              </span>
            </div>
            <h2 className="font-display text-4xl font-extrabold tracking-tight">It's your turn!</h2>
            <p className="mt-2 text-sm font-medium text-white/90">
              Token <span className="font-mono font-bold">#{entry.tokenNumber}</span> was called. Please head to the counter now.
            </p>
          </div>
        )}

        {/* SERVING */}
        {isServing && (
          <div className="rounded-3xl border-2 border-gray-900 bg-signal-400 p-6 text-center text-gray-900 shadow-pop">
            <div className="inline-flex items-center gap-2 font-display font-extrabold text-xl">
              <Sparkles className="w-5 h-5" />
              You're being served
            </div>
            <p className="text-sm mt-1 font-medium text-gray-800">
              Show token <span className="font-mono font-bold">#{entry.tokenNumber}</span> to the staff.
            </p>
          </div>
        )}

        {/* SERVED */}
        {isServed && (
          <div className="bg-white rounded-3xl p-7 border-2 border-gray-900 text-center shadow-pop">
            <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto mb-2" />
            <h3 className="font-display text-2xl font-extrabold text-gray-900">All done!</h3>
            <p className="text-sm text-gray-500 mt-1">Thanks for visiting {businessName}.</p>
            <div className="mt-5">
              <Link to={`/queue/${queueId}/join`}>
                <Button variant="secondary" className="w-full">
                  Join another queue
                </Button>
              </Link>
            </div>
          </div>
        )}

        {/* SKIPPED */}
        {isSkipped && (
          <div className="bg-white rounded-3xl p-7 border-2 border-gray-900 text-center shadow-pop">
            <XCircle className="w-12 h-12 text-rose-500 mx-auto mb-2" />
            <h3 className="font-display text-2xl font-extrabold text-gray-900">Token skipped</h3>
            <p className="text-sm text-gray-500 mt-1">
              Token #{entry.tokenNumber} was called but skipped. Talk to the counter staff or rejoin the queue.
            </p>
            <div className="mt-5">
              <Link to={`/queue/${queueId}/join`}>
                <Button variant="accent" className="w-full">
                  Rejoin queue
                </Button>
              </Link>
            </div>
          </div>
        )}

        {/* CANCELLED */}
        {isCancelled && (
          <div className="bg-white rounded-3xl p-7 border-2 border-gray-900 text-center shadow-pop">
            <LogOut className="w-12 h-12 text-gray-400 mx-auto mb-2" />
            <h3 className="font-display text-2xl font-extrabold text-gray-900">You left the queue</h3>
            <p className="text-sm text-gray-500 mt-1">Changed your mind? You can take a new token any time.</p>
            <div className="mt-5">
              <Link to={`/queue/${queueId}/join`}>
                <Button variant="accent" className="w-full">
                  Join again
                </Button>
              </Link>
            </div>
          </div>
        )}

        {/* Token ticket */}
        <div className={`ticket rounded-3xl border-2 border-gray-900 shadow-pop px-6 pt-6 pb-7 text-center ${isServed || isCancelled || isSkipped ? 'opacity-60' : ''}`} style={{ '--cut': (isWaiting || isCalled) ? '57%' : '70%' }}>
          <div className="flex items-start justify-between text-left gap-3">
            <div className="min-w-0">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">{businessName}</p>
              <p className="font-display font-extrabold text-lg text-gray-900 leading-tight truncate">{queueName}</p>
            </div>
            <Badge
              variant={isCalled ? 'primary' : isServing ? 'live' : isWaiting ? 'warning' : isSkipped ? 'error' : 'default'}
              size="md"
              dot
            >
              {statusLabel}
            </Badge>
          </div>

          <p className="mt-7 text-[10px] font-bold uppercase tracking-[0.25em] text-gray-400">Your token</p>
          <p className="font-mono font-bold text-gray-900 leading-none text-[5.5rem] sm:text-[6.5rem] tracking-tight">
            <span className="text-brand-500">#</span>
            {entry.tokenNumber}
          </p>
          <p className="mt-2 text-sm font-semibold text-gray-600">{entry.customerName || 'Guest'}</p>

          {/* Perforation spacer + live stats */}
          <div className={(isWaiting || isCalled) ? 'mt-14 pt-5 border-t-2 border-dashed border-gray-300 text-left' : 'mt-10'}>
            {(isWaiting || isCalled) && (
              <>
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-2xl bg-gray-100 p-4">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-gray-500">
                      <Users className="w-3.5 h-3.5" />
                      People ahead
                    </div>
                    <div className="font-display text-4xl font-extrabold text-gray-900 mt-1">{ahead}</div>
                  </div>
                  <div className="rounded-2xl bg-gray-100 p-4">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-gray-500">
                      <Clock className="w-3.5 h-3.5" />
                      Est. wait
                    </div>
                    <div className="font-display text-4xl font-extrabold text-gray-900 mt-1">
                      ~{entry.estimatedWaitMinutes ?? 0}
                      <span className="text-xl">m</span>
                    </div>
                  </div>
                </div>

                {/* Queue dots */}
                <div className="mt-5 flex items-center gap-1.5 flex-wrap" aria-label={`${ahead} people ahead of you`}>
                  {Array.from({ length: dotCount }).map((_, i) => (
                    <span key={i} className="w-3.5 h-3.5 rounded-full bg-gray-300" />
                  ))}
                  {extraAhead > 0 && <span className="text-xs font-bold text-gray-500">+{extraAhead}</span>}
                  <span className="relative ml-1 flex w-5 h-5">
                    {isWaiting && <span className="absolute inset-0 rounded-full bg-brand-500/50 animate-ring" />}
                    <span className="relative w-5 h-5 rounded-full bg-brand-500 border-2 border-gray-900" />
                  </span>
                  <span className="text-xs font-bold text-gray-900">You</span>
                </div>
              </>
            )}

            {entry.currentlyServingToken && (
              <div className="mt-5 flex items-center justify-between rounded-2xl border-2 border-gray-900 bg-white px-4 py-3 text-sm">
                <span className="font-semibold text-gray-600">Now serving</span>
                <span className="font-mono font-bold text-lg text-gray-900">#{entry.currentlyServingToken}</span>
              </div>
            )}
          </div>
        </div>

        {(isWaiting || isCalled) && (
          <div>
            <Button
              variant="ghost"
              size="sm"
              className="w-full text-gray-500 hover:text-rose-600 hover:bg-rose-50"
              onClick={() => setLeaveModalOpen(true)}
            >
              Leave queue
            </Button>
          </div>
        )}
      </div>

      <div className="text-center text-xs text-gray-500 pt-8 pb-2">
        <p className="inline-flex items-center gap-1.5 font-semibold">
          <span className={`w-1.5 h-1.5 rounded-full ${isConnected ? 'bg-emerald-500 animate-pulse' : 'bg-gray-400'}`} />
          {isConnected ? 'Live: this page updates by itself' : 'Reconnecting...'}
        </p>
        <p className="mt-1">Bookmark this page to get back to your place.</p>
      </div>

      <Modal
        isOpen={leaveModalOpen}
        onClose={() => setLeaveModalOpen(false)}
        title="Leave the queue?"
        subtitle="You'll lose your place in line."
        footer={
          <>
            <Button variant="secondary" onClick={() => setLeaveModalOpen(false)} disabled={leaving}>
              Stay in queue
            </Button>
            <Button variant="danger" loading={leaving} onClick={handleLeaveQueue}>
              Yes, leave
            </Button>
          </>
        }
      >
        <p className="text-sm text-gray-600">
          Cancel token <strong className="font-mono">#{entry?.tokenNumber}</strong>? If you leave, a new token goes
          to the back of the line.
        </p>
        {leaveError && (
          <Alert type="error" className="mt-4">
            {leaveError}
          </Alert>
        )}
      </Modal>
    </Shell>
  );
}
