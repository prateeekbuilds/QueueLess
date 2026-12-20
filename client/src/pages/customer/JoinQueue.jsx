import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Users, Clock, AlertCircle, ArrowRight } from 'lucide-react';
import queueService from '../../services/queue.service';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import Alert from '../../components/common/Alert';
import Spinner from '../../components/common/Spinner';
import Logo from '../../components/common/Logo';

function Shell({ children }) {
  return (
    <div className="min-h-screen bg-dots bg-gray-50 flex flex-col justify-center py-10 px-4 sm:px-6" style={{ '--ticket-bg': '#FAF8F3' }}>
      {children}
    </div>
  );
}

export default function JoinQueue() {
  const { queueId } = useParams();
  const navigate = useNavigate();

  const [queueInfo, setQueueInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');

  // Check if customer already has an active entry stored in localStorage for this queue
  useEffect(() => {
    const savedEntry = localStorage.getItem(`queueless_entry_${queueId}`);
    if (savedEntry) {
      try {
        const parsed = JSON.parse(savedEntry);
        if (parsed?.id) {
          navigate(`/queue/${queueId}/status/${parsed.id}`, { replace: true });
          return;
        }
      } catch (e) {
        // invalid JSON in localStorage, clear it
        localStorage.removeItem(`queueless_entry_${queueId}`);
      }
    }

    // Fetch public queue info
    const fetchInfo = async () => {
      try {
        setLoading(true);
        const res = await queueService.getPublicQueueInfo(queueId);
        const data = res?.data?.queue || res?.data || res;
        setQueueInfo(data);
      } catch (err) {
        setError(err.message || 'Unable to load queue information.');
      } finally {
        setLoading(false);
      }
    };

    fetchInfo();
  }, [queueId, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!customerName.trim()) {
      setError('Please enter your name');
      return;
    }

    setSubmitting(true);
    setError('');

    try {
      const res = await queueService.joinQueue(queueId, {
        customerName: customerName.trim(),
        customerPhone: customerPhone.trim() || undefined,
      });

      const entry = res?.data?.entry || res?.entry || res?.data;

      if (entry?.id) {
        // Save to localStorage for quick resumption
        localStorage.setItem(
          `queueless_entry_${queueId}`,
          JSON.stringify({
            id: entry.id,
            tokenNumber: entry.tokenNumber,
            queueId,
          })
        );

        navigate(`/queue/${queueId}/status/${entry.id}`);
      }
    } catch (err) {
      setError(err.message || 'Failed to join the queue. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <Shell>
        <div className="text-center">
          <Spinner size="lg" className="text-brand-500 mb-3" />
          <p className="text-sm font-semibold text-gray-600">Loading queue...</p>
        </div>
      </Shell>
    );
  }

  if (error && !queueInfo) {
    return (
      <Shell>
        <div className="max-w-md w-full mx-auto bg-white rounded-3xl p-8 border-2 border-gray-900 shadow-pop text-center">
          <div className="w-14 h-14 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center mx-auto mb-4 -rotate-3">
            <AlertCircle className="w-7 h-7" />
          </div>
          <h2 className="font-display text-2xl font-extrabold text-gray-900">Queue not found</h2>
          <p className="text-sm text-gray-600 mt-2">{error}</p>
          <div className="mt-6">
            <Link to="/">
              <Button variant="secondary" className="w-full">
                Back to home
              </Button>
            </Link>
          </div>
        </div>
      </Shell>
    );
  }

  const isPaused = queueInfo?.status === 'PAUSED';
  const isClosed = queueInfo?.status === 'CLOSED';
  const isFull = queueInfo?.isFull;
  const cannotJoin = isPaused || isClosed || isFull;

  return (
    <Shell>
      <div className="max-w-md w-full mx-auto space-y-5">
        <div className="flex justify-center">
          <Logo markClass="w-8 h-8" textClass="text-gray-900 text-lg" />
        </div>

        {/* Queue info ticket */}
        <div className="ticket rounded-3xl border-2 border-gray-900 shadow-pop px-6 pt-6 pb-7" style={{ '--cut': '55%' }}>
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-600">
                {queueInfo?.business?.name || 'Business'}
              </p>
              <h1 className="font-display font-extrabold text-3xl text-gray-900 leading-tight mt-1">
                {queueInfo?.name}
              </h1>
              {queueInfo?.description && (
                <p className="text-sm text-gray-500 mt-1.5">{queueInfo.description}</p>
              )}
            </div>
            <span
              className={`shrink-0 text-xs font-bold px-2.5 py-1 rounded-full ring-1 ring-inset ${
                queueInfo?.status === 'ACTIVE'
                  ? 'bg-signal-400 text-gray-900 ring-gray-900/15'
                  : 'bg-amber-50 text-amber-800 ring-amber-600/25'
              }`}
            >
              {queueInfo?.status === 'ACTIVE' ? 'Open' : queueInfo?.status}
            </span>
          </div>

          <div className="mt-12 pt-5 border-t-2 border-dashed border-gray-300 grid grid-cols-2 gap-3">
            <div className="rounded-2xl bg-gray-100 p-4">
              <span className="text-xs font-semibold text-gray-500 flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5" />
                Waiting now
              </span>
              <div className="font-display text-4xl font-extrabold text-gray-900 mt-1">
                {queueInfo?.waitingCount ?? 0}
              </div>
            </div>
            <div className="rounded-2xl bg-gray-100 p-4">
              <span className="text-xs font-semibold text-gray-500 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                Est. wait
              </span>
              <div className="font-display text-4xl font-extrabold text-gray-900 mt-1">
                ~{queueInfo?.estimatedWaitTime ?? 0}
                <span className="text-xl">m</span>
              </div>
            </div>
          </div>
        </div>

        {error && (
          <Alert type="error" onClose={() => setError('')}>
            {error}
          </Alert>
        )}

        {isPaused && (
          <Alert type="warning" title="Queue paused">
            The business paused new check-ins for now. Please check back shortly.
          </Alert>
        )}

        {isClosed && (
          <Alert type="warning" title="Queue closed">
            This queue isn't accepting new check-ins right now.
          </Alert>
        )}

        {isFull && (
          <Alert type="warning" title="Queue is full">
            This queue has reached its limit ({queueInfo?.maxCapacity} people). Try again once tokens move along.
          </Alert>
        )}

        {/* Check-in form */}
        <div className="bg-white rounded-3xl p-6 sm:p-7 border-2 border-gray-900 shadow-pop">
          <h2 className="font-display font-extrabold text-xl text-gray-900 mb-4">Get your token</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Your name"
              type="text"
              required
              autoComplete="name"
              placeholder="e.g. Alex Morgan"
              disabled={cannotJoin}
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
            />

            <Input
              label="Phone (optional)"
              type="tel"
              autoComplete="tel"
              placeholder="e.g. +91 98765 43210"
              disabled={cannotJoin}
              value={customerPhone}
              onChange={(e) => setCustomerPhone(e.target.value)}
            />

            <Button
              type="submit"
              variant="accent"
              disabled={cannotJoin}
              loading={submitting}
              size="lg"
              className="w-full !mt-6 border-2 border-gray-900"
            >
              Join the queue
              <ArrowRight className="w-4 h-4" />
            </Button>
          </form>

          <p className="text-[11px] text-gray-400 text-center mt-4">
            Your token is saved on this device, so you can close the page and come back.
          </p>
        </div>
      </div>
    </Shell>
  );
}
