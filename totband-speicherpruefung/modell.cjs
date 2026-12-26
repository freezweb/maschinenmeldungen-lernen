// Fictional, device-independent teaching model. No network or machine access.
function simulate(samples, deadband, interval) {
  if (!Number.isFinite(deadband) || deadband < 0 || !Number.isInteger(interval) || interval < 1)
    throw new Error('Ungültige Einstellungen');
  let lastRaw = null, accepted = null, lastQuality = null, lastSaved = null, previousTime = -1;
  return samples.map(({time, raw, quality}) => {
    if (!Number.isInteger(time) || time < 0 || time <= previousTime || !Number.isFinite(raw) || !['good','bad'].includes(quality))
      throw new Error('Ungültige Messreihe');
    const rawChanged = lastRaw === null || raw !== lastRaw;
    const qualityChanged = lastQuality !== null && quality !== lastQuality;
    const value = quality === 'good' && (accepted === null || Math.abs(raw - accepted) > deadband) ? raw : accepted;
    const valueChanged = value !== accepted;
    const reason = qualityChanged ? 'Qualität' : quality === 'bad' ? '' : valueChanged || lastSaved === null ? 'Wert' : time - lastSaved >= interval ? 'Intervall' : '';
    if (reason) lastSaved = time;
    lastRaw = raw; accepted = value; lastQuality = quality; previousTime = time;
    return {time, raw, quality, value, rawChanged, valueChanged, reason};
  });
}
if (typeof module !== 'undefined') module.exports = {simulate};
