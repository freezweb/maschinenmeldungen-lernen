// Offline teaching example. No network access or machine control.
const timestamp = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})(?:\.\d{1,3})?(?:Z|[+-](\d{2}):(\d{2}))$/;
function validTime(value) {
    if (typeof value !== "string") return false;
    const m = timestamp.exec(value);
    if (!m) return false;
    const [, y, month, day, h, min, sec, oh = "0", om = "0"] = m;
    const date = new Date(Date.UTC(+y, +month - 1, +day));
    return date.getUTCFullYear() === +y && date.getUTCMonth() === +month - 1 &&
        date.getUTCDate() === +day && +h < 24 && +min < 60 && +sec < 60 &&
        +oh <= 14 && +om < 60 && (+oh < 14 || +om === 0) && Number.isFinite(Date.parse(value));
}
const nonempty = x => typeof x === "string" && x.trim().length > 0;
const fields = ["machine", "event_id", "time", "load_pct", "power_kw", "quality"];
const signature = row => JSON.stringify(fields.map(k => row?.[k] ?? null));

export function prepare(rows) {
    if (!Array.isArray(rows)) throw new TypeError("Expected an array of events");
    const groups = new Map(), rejected = [];
    for (const [index, row] of rows.entries()) {
        if (!row || !nonempty(row.machine) || !nonempty(row.event_id)) {
            rejected.push({index, reason: "missing_identity"});
            continue;
        }
        const key = JSON.stringify([row.machine, row.event_id]);
        if (!groups.has(key)) groups.set(key, []);
        groups.get(key).push({index, row});
    }
    const accepted = [];
    for (const group of groups.values()) {
        if (new Set(group.map(x => signature(x.row))).size !== 1) {
            for (const x of group) rejected.push({index: x.index, reason: "conflicting_event"});
            continue;
        }
        const {index, row} = group[0];
        let reason;
        if (row.quality !== "good") reason = "bad_quality";
        else if (!validTime(row.time)) reason = "invalid_time";
        else if (!Number.isFinite(row.load_pct) || row.load_pct < 0 || row.load_pct > 100 ||
                 !Number.isFinite(row.power_kw) || row.power_kw < 0) reason = "invalid_measurement";
        if (reason) rejected.push({index, reason});
        else accepted.push({index, row: {...row}});
        for (const x of group.slice(1)) rejected.push({index: x.index, reason: "duplicate"});
    }
    return {accepted, rejected: rejected.sort((a,b) => a.index-b.index)};
}

export function train(rows, machine) {
    if (!nonempty(machine)) throw new Error("Machine required");
    const data = prepare(rows).accepted.map(x => x.row).filter(x => x.machine === machine);
    if (data.length < 4) throw new Error("At least four valid training events required");
    const x = data.map(r => r.load_pct), y = data.map(r => r.power_kw);
    const mean = a => a.reduce((s,v) => s+v, 0)/a.length;
    const mx = mean(x), my = mean(y);
    const variance = x.reduce((s,v) => s+(v-mx)**2, 0);
    if (variance === 0) throw new Error("Training loads must vary");
    const slope = x.reduce((s,v,i) => s+(v-mx)*(y[i]-my), 0)/variance;
    const intercept = my-slope*mx;
    const rmse = Math.sqrt(mean(y.map((v,i) => (v-(intercept+slope*x[i]))**2)));
    if (![slope, intercept, rmse].every(Number.isFinite)) throw new Error("Non-finite model");
    return {machine, slope, intercept, rmse, count: data.length,
        min_load: x.reduce((a,b) => Math.min(a,b), Infinity), max_load: x.reduce((a,b) => Math.max(a,b), -Infinity)};
}

export function score(rows, model) {
    if (!model || !nonempty(model.machine) ||
        ![model.slope, model.intercept, model.rmse, model.min_load, model.max_load].every(Number.isFinite) ||
        model.rmse < 0 || model.min_load > model.max_load) throw new Error("Invalid model");
    const {accepted, rejected} = prepare(rows);
    const observations = accepted.map(({index, row}) => {
        if (row.machine !== model.machine) return {index, status: "unknown_machine"};
        if (row.load_pct < model.min_load || row.load_pct > model.max_load)
            return {index, status: "outside_training_range"};
        const expected = model.intercept + model.slope*row.load_pct;
        const residual = row.power_kw-expected;
        return {index, status: Math.abs(residual) > Math.max(0.5, 3*model.rmse) ? "review" : "within_demo_range",
                expected_kw: expected, residual_kw: residual};
    });
    return {observations, rejected};
}
