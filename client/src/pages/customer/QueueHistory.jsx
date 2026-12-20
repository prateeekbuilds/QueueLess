import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { History, ExternalLink } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import queueService from '../../services/queue.service';
import { STATUS_COLORS } from '../../utils/constants';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Spinner from '../../components/common/Spinner';

const formatWhen = (iso) =>
  new Date(iso).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' });

export default function QueueHistory() {
  const { user, loading: authLoading } = useAuth();
  const [localTokens, setLocalTokens] = useState([]);
  const [serverEntries, setServerEntries] = useState([]);
  const [loadingServer, setLoadingServer] = useState(false);

  // Guest tokens saved on this device
  useEffect(() => {
    const saved = [];
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && key.startsWith('queueless_entry_')) {
        try {
          const val = JSON.parse(localStorage.getItem(key));
          if (val?.id && val?.queueId) saved.push(val);
        } catch (e) {
          // ignore invalid items
        }
      }
    }
    setLocalTokens(saved);
  }, []);

  // Logged-in customers get their real history from the server (works on any device)
  useEffect(() => {
    if (authLoading || !user) return;
    let cancelled = false;
    setLoadingServer(true);
    queueService
      .getMyEntries()
      .then((res) => {
        if (!cancelled) setServerEntries(res?.data?.entries || res?.entries || []);
      })
      .catch(() => {})
      .finally(() => {
        if (!cancelled) setLoadingServer(false);
      });
    return () => {
      cancelled = true;
    };
  }, [user, authLoading]);

  const serverIds = new Set(serverEntries.map((e) => e.id));
  const deviceOnly = localTokens.filter((t) => !serverIds.has(t.id));
  const isEmpty = serverEntries.length === 0 && deviceOnly.length === 0;

  return (
    <div className="min-h-[calc(100vh-16rem)] max-w-4xl mx-auto py-10 px-4 sm:px-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 tracking-tight">My Queue Activity</h1>
        <p className="text-sm text-gray-500 mt-1">
          {user
            ? 'Your tokens, saved to your account and available on any device'
            : 'Tokens saved on this device. Sign in to keep your history across devices.'}
        </p>
      </div>

      {loadingServer && (
        <div className="flex justify-center py-10">
          <Spinner size="lg" className="text-blue-600" />
        </div>
      )}

      {!loadingServer && isEmpty && (
        <Card className="text-center py-12">
          <div className="w-12 h-12 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mx-auto mb-4">
            <History className="w-6 h-6" />
          </div>
          <h3 className="text-base font-semibold text-gray-900">No queue tokens yet</h3>
          <p className="text-sm text-gray-500 mt-1 max-w-md mx-auto">
            When you scan a QR code and join a virtual queue, your token will appear here for easy tracking.
          </p>
          <div className="mt-6">
            <Link to="/">
              <Button variant="primary">Explore Platform</Button>
            </Link>
          </div>
        </Card>
      )}

      {serverEntries.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-wider">Your tokens</h2>
          {serverEntries.map((item) => {
            const colors = STATUS_COLORS[item.status] || STATUS_COLORS.WAITING;
            return (
              <Card key={item.id} className="hover:border-blue-300 transition-all">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="w-14 h-14 shrink-0 rounded-2xl bg-blue-50 border border-blue-200 flex flex-col items-center justify-center text-blue-800 font-black text-xl">
                      <span className="text-[10px] text-blue-600 font-semibold uppercase">Token</span>
                      #{item.tokenNumber}
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-bold text-gray-900 truncate">
                        {item.queue?.business?.name || 'Business'} · {item.queue?.name || 'Queue'}
                      </h3>
                      <p className="text-xs text-gray-500 mt-0.5">{formatWhen(item.joinedAt)}</p>
                      <span
                        className={`mt-1 inline-block rounded-full px-2 py-0.5 text-[11px] font-semibold ring-1 ring-inset ${colors.badge}`}
                      >
                        {item.status}
                      </span>
                    </div>
                  </div>
                  <Link to={`/queue/${item.queueId}/status/${item.id}`}>
                    <Button variant="secondary" size="sm" icon={ExternalLink}>
                      View
                    </Button>
                  </Link>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {deviceOnly.length > 0 && (
        <div className="space-y-4 mt-8">
          <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-wider">
            Guest tokens on this device
          </h2>
          {deviceOnly.map((item) => (
            <Card key={item.id} className="hover:border-blue-300 transition-all">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-blue-50 border border-blue-200 flex flex-col items-center justify-center text-blue-800 font-black text-xl">
                    <span className="text-[10px] text-blue-600 font-semibold uppercase">Token</span>
                    #{item.tokenNumber}
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">Queue #{item.queueId.slice(-6)}</h3>
                  </div>
                </div>
                <Link to={`/queue/${item.queueId}/status/${item.id}`}>
                  <Button variant="secondary" size="sm" icon={ExternalLink}>
                    View Live Status
                  </Button>
                </Link>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
