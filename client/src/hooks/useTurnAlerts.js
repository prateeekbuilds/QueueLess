import { useEffect, useRef, useState, useCallback } from 'react';

const supported = typeof window !== 'undefined' && 'Notification' in window;
const ALMOST_THERE_AHEAD = 2;

/**
 * Tells the customer when their token is called (or nearly up) even if the tab is in the
 * background: system notification (if permitted), phone vibration, and a flashing tab title.
 * Needs no accounts or paid services. Real SMS/WhatsApp pushes are a separate backend feature.
 */
export default function useTurnAlerts(entry) {
  const [permission, setPermission] = useState(supported ? Notification.permission : 'denied');
  const lastStatus = useRef(null);
  const warnedAlmost = useRef(false);

  const notify = useCallback(
    (title, body, vibrate) => {
      try {
        if (vibrate && navigator.vibrate) navigator.vibrate(vibrate);
        if (supported && permission === 'granted' && document.visibilityState !== 'visible') {
          new Notification(title, { body, tag: 'queueless-turn' });
        }
      } catch {
        // Notifications are best-effort; never break the page because of them.
      }
    },
    [permission]
  );

  // Fire alerts on status transitions
  useEffect(() => {
    if (!entry) return;
    const prev = lastStatus.current;
    lastStatus.current = entry.status;

    if (entry.status === 'CALLED' && prev !== 'CALLED') {
      notify(`It's your turn! Token #${entry.tokenNumber}`, 'Please proceed to the counter.', [
        300, 150, 300, 150, 600,
      ]);
    } else if (
      entry.status === 'WAITING' &&
      !warnedAlmost.current &&
      typeof entry.peopleAhead === 'number' &&
      entry.peopleAhead <= ALMOST_THERE_AHEAD
    ) {
      warnedAlmost.current = true;
      notify(
        `Almost your turn: ${entry.peopleAhead} ahead`,
        `Token #${entry.tokenNumber} will be called soon. Head to the venue.`,
        [200, 100, 200]
      );
    }
  }, [entry, notify]);

  // Flash the tab title while the token is called
  useEffect(() => {
    if (!entry || entry.status !== 'CALLED') return undefined;
    const original = document.title;
    let on = false;
    const id = setInterval(() => {
      on = !on;
      document.title = on ? `🔔 YOUR TURN #${entry.tokenNumber}` : original;
    }, 1000);
    return () => {
      clearInterval(id);
      document.title = original;
    };
  }, [entry]);

  const enable = useCallback(async () => {
    if (!supported) return;
    const result = await Notification.requestPermission();
    setPermission(result);
  }, []);

  return { canAsk: supported && permission === 'default', permission, enable };
}
