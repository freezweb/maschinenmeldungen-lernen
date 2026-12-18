export function dekodiere(wort1, wort2) {
  const woerter = [wort1, wort2].map(w => {
    if (!/^(?:0x)?[0-9a-f]{4}$/i.test(w.trim())) throw new RangeError('Je Register genau vier Hexziffern eingeben.');
    return parseInt(w.trim().replace(/^0x/i, ''), 16);
  });
  const bytes = [woerter[0] >> 8, woerter[0] & 255, woerter[1] >> 8, woerter[1] & 255];
  return Object.fromEntries(Object.entries({
    ABCD: [0,1,2,3], BADC: [1,0,3,2], CDAB: [2,3,0,1], DCBA: [3,2,1,0]
  }).map(([name, indices]) => {
    const view = new DataView(new ArrayBuffer(4));
    indices.forEach((index, pos) => view.setUint8(pos, bytes[index]));
    return [name, view.getFloat32(0, false)];
  }));
}

export function pruefe(proben, toleranz) {
  if (!Number.isFinite(toleranz) || toleranz < 0 || !proben.length) throw new RangeError('Gültige Toleranz und mindestens eine Probe erforderlich.');
  const zeilen = proben.map(p => {
    if (!Number.isFinite(p.ref)) throw new RangeError('Ein endlicher Referenzwert ist erforderlich.');
    return { ref: p.ref, werte: dekodiere(p.wort1, p.wort2) };
  });
  const folge = Object.keys(zeilen[0].werte);
  const treffer = folge.filter(f => zeilen.every(z => Number.isFinite(z.werte[f]) && Math.abs(z.werte[f] - z.ref) <= toleranz));
  return { zeilen, treffer };
}
