"use strict";

// Offline teaching model. Times are monotonic milliseconds supplied by the caller.
function assess({ connected, generation, now, heartbeat, maxAge }) {
  if (!Number.isSafeInteger(generation) || generation < 1 ||
      !Number.isSafeInteger(now) || now < 0 ||
      !Number.isSafeInteger(maxAge) || maxAge <= 0 || typeof connected !== "boolean") {
    throw new TypeError("Invalid monitoring inputs");
  }
  if (!connected) return "transport_offline";
  if (heartbeat == null || heartbeat.generation !== generation) return "unverified";
  if (!Number.isSafeInteger(heartbeat.at) || heartbeat.at < 0 || heartbeat.at > now) {
    throw new TypeError("Invalid heartbeat time");
  }
  return now - heartbeat.at > maxAge ? "stale" : "observed_recently";
}

module.exports = { assess };

if (require.main === module) {
  const base = { connected: true, generation: 2, now: 10000, maxAge: 3000 };
  const cases = [
    { ...base, connected: false, heartbeat: null },
    { ...base, heartbeat: { generation: 1, at: 9900 } },
    { ...base, heartbeat: { generation: 2, at: 5000 } },
    { ...base, heartbeat: { generation: 2, at: 9500 } },
  ];
  for (const sample of cases) console.log(assess(sample));
}
