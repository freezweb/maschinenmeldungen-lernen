(function (root) {
  "use strict";
  function evaluate(rows) {
    if (!Array.isArray(rows) || rows.length < 3) throw new Error("Mindestens drei Messwerte sind nötig.");
    const interval = 100;
    for (let i = 0; i < rows.length; i++) {
      const { time, raw } = rows[i];
      if (!Number.isFinite(time) || time < 0 || !Number.isInteger(raw) || raw < -32768 || raw > 32767)
        throw new Error("Zeit oder vorzeichenbehafteter 16-Bit-Rohwert ist ungültig.");
      if (i && (time <= rows[i - 1].time || Math.abs((time - rows[i - 1].time) / interval - 1) > 0.2 + 1e-12))
        throw new Error("Zeitabstand außerhalb der Toleranz von 20 %. Das gesamte Fenster wird verworfen.");
    }
    const values = rows.map(r => Number((r.raw * 0.1).toFixed(1)));
    const rate = (rows.length - 1) * 1000 / (rows[rows.length - 1].time - rows[0].time);
    return {
      values,
      csv: values.map(v => String(v)).join("\n") + "\n",
      metadata: {
        sampling_rate: rate, signal_unit: "mm/s",
        measurement: { asset_id: "DEMO-101", measurement_point_id: "motor_de_h",
          acquired_at: "2026-01-01T08:00:00+00:00", declared_by: "browser-demo" },
        source: "Fiktive Modbus/TCP-Rohwerte, vor Export skaliert",
        register_pdu_address: 100, function: 4, scale_factor_applied: 0.1
      }
    };
  }
  if (typeof module !== "undefined" && module.exports) module.exports = { evaluate };
  else root.TrendDemo = { evaluate };
})(typeof globalThis !== "undefined" ? globalThis : this);
