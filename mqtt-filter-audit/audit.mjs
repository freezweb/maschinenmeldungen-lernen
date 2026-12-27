const encoder = new TextEncoder();

export function validate(value, filter = false) {
  if (typeof value !== "string" || !value || value.includes("\0") ||
      !value.isWellFormed() || encoder.encode(value).length > 65535) {
    throw new Error("Ungültige MQTT-Zeichenfolge.");
  }
  if (filter) {
    if (value.startsWith("$share/")) throw new Error("Shared Subscriptions sind ausgeschlossen.");
    const levels = value.split("/");
    levels.forEach((level, i) => {
      if ((level.includes("+") && level !== "+") ||
          (level.includes("#") && (level !== "#" || i !== levels.length - 1))) {
        throw new Error("Ungültiger MQTT-Filter.");
      }
    });
  } else if (value.includes("+") || value.includes("#")) {
    throw new Error("Topic-Namen dürfen keine Wildcards enthalten.");
  }
  return value;
}

export function matches(filter, topic) {
  validate(filter, true);
  validate(topic);
  if (topic.startsWith("$") && "+#".includes(filter[0])) return false;
  const pattern = filter.split("/"), levels = topic.split("/");
  for (let i = 0; i < pattern.length; i++) {
    if (pattern[i] === "#") return true;
    if (i >= levels.length || (pattern[i] !== "+" && pattern[i] !== levels[i])) return false;
  }
  return pattern.length === levels.length;
}

export function audit(filters, topics) {
  if (!Array.isArray(filters) || !Array.isArray(topics)) {
    throw new Error("filters und topics müssen Arrays sein.");
  }
  if (filters.length > 200 || topics.length > 1000) throw new Error("Inventar zu groß.");
  filters.forEach(x => validate(x, true));
  topics.forEach(x => validate(x));
  const unique = [...new Set(topics)].sort();
  const matched = filters.map(filter => new Set(unique.filter(topic => matches(filter, topic))));
  const result = [];
  for (let a = 0; a < filters.length; a++) {
    for (let b = a + 1; b < filters.length; b++) {
      for (const topic of matched[a]) {
        if (matched[b].has(topic)) {
          if (result.length >= 10000) throw new Error("Zu viele Treffer. Bitte Inventar eingrenzen.");
          result.push({filter_indices: [a, b], topic});
        }
      }
    }
  }
  return result;
}
