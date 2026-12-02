/**
 * Simple in-memory rate limiter.
 * Tracks failed login attempts per IP address.
 * Blocks after MAX_ATTEMPTS within WINDOW_MS.
 *
 * Note: resets on server restart. Good enough for a small deployment.
 * For production scale, use Redis (e.g. Upstash) instead.
 */

const MAX_ATTEMPTS = 5;         // block after 5 failed attempts
const WINDOW_MS = 15 * 60 * 1000; // 15 minute window
const BLOCK_MS = 30 * 60 * 1000;  // block for 30 minutes

const store = new Map();

function getRecord(ip) {
  return store.get(ip) || { attempts: 0, firstAttempt: Date.now(), blockedUntil: 0 };
}

export function checkRateLimit(ip) {
  const now = Date.now();
  const record = getRecord(ip);

  // Still blocked
  if (record.blockedUntil > now) {
    const minutesLeft = Math.ceil((record.blockedUntil - now) / 60000);
    return {
      allowed: false,
      error: `Too many failed attempts. Try again in ${minutesLeft} minute${minutesLeft === 1 ? "" : "s"}.`,
    };
  }

  // Window expired — reset
  if (now - record.firstAttempt > WINDOW_MS) {
    store.set(ip, { attempts: 0, firstAttempt: now, blockedUntil: 0 });
    return { allowed: true };
  }

  return { allowed: true };
}

export function recordFailedAttempt(ip) {
  const now = Date.now();
  const record = getRecord(ip);

  const attempts = record.attempts + 1;

  if (attempts >= MAX_ATTEMPTS) {
    store.set(ip, {
      attempts,
      firstAttempt: record.firstAttempt || now,
      blockedUntil: now + BLOCK_MS,
    });
  } else {
    store.set(ip, {
      attempts,
      firstAttempt: record.firstAttempt || now,
      blockedUntil: 0,
    });
  }
}

export function clearAttempts(ip) {
  store.delete(ip);
}
