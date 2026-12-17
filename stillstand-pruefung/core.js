(function (root) {
  "use strict";
  function instant(value) {
    if (typeof value !== "string" || !/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\dZ$/.test(value)) throw Error("UTC-Zeit im Format YYYY-MM-DDTHH:mm:ssZ erforderlich.");
    const ms = Date.parse(value);
    if (!Number.isFinite(ms) || new Date(ms).toISOString().replace(".000Z", "Z") !== value) throw Error("Ungültiger UTC-Zeitpunkt.");
    return ms;
  }
  function analyze(input) {
    if (!input || !Array.isArray(input.events) || typeof input.machine !== "string" || !input.machine.trim()) throw Error("Maschine und Ereignisliste erforderlich.");
    const start = instant(input.start), end = instant(input.end);
    if (end <= start) throw Error("Das Zeitfenster muss positiv sein.");
    const seen = new Map(), points = new Map([[start, [0,0]], [end, [0,0]]]);
    function add(t, kind, delta) {
      if (!points.has(t)) points.set(t, [0,0]);
      points.get(t)[kind] += delta;
    }
    let duplicates = 0, outside = 0;
    for (const e of input.events) {
      if (!e || typeof e.id !== "string" || !e.id.trim() || e.machine !== input.machine || !["planned","unplanned"].includes(e.kind)) throw Error("Ereignis-ID, passende Maschine und Stillstandsart erforderlich.");
      const a = instant(e.start), b = instant(e.end);
      if (b <= a) throw Error("Ereignisende muss nach dem Beginn liegen.");
      const signature = JSON.stringify([e.machine,e.kind,a,b]);
      if (seen.has(e.id)) {
        if (seen.get(e.id) !== signature) throw Error("Widersprüchliche Ereignis-ID: " + e.id);
        duplicates++; continue;
      }
      seen.set(e.id, signature);
      const left = Math.max(a,start), right = Math.min(b,end);
      if (right <= left) { outside++; continue; }
      const kind = e.kind === "planned" ? 0 : 1;
      add(left,kind,1); add(right,kind,-1);
    }
    const times = [...points.keys()].sort((a,b) => a-b);
    let planned = 0, unplanned = 0;
    const duration = {plannedOnly:0,unplannedOnly:0,overlap:0,unrecorded:0}, segments = [];
    for (let i=0;i<times.length-1;i++) {
      const t=times[i], next=times[i+1], delta=points.get(t);
      planned += delta[0]; unplanned += delta[1];
      const category = planned && unplanned ? "overlap" : planned ? "plannedOnly" : unplanned ? "unplannedOnly" : "unrecorded";
      duration[category] += next-t;
      const previous = segments[segments.length-1];
      if (previous && previous.category === category) previous.end = next;
      else segments.push({start:t,end:next,category});
    }
    return {windowMs:end-start, downtimeMs:duration.plannedOnly+duration.unplannedOnly+duration.overlap, ...duration, duplicates, outside, segments};
  }
  if (typeof module !== "undefined" && module.exports) module.exports = {analyze};
  else root.Downtime = {analyze};
})(typeof globalThis !== "undefined" ? globalThis : this);
