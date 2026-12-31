# Chargengenealogie als lokale CSV-Prüfung

Kostenloses Lernwerkzeug von Anesda Nord für produzierende Unternehmen. `index.html` im Browser öffnen. Die Beispieldaten sind fiktiv. Es werden keine Daten übertragen oder gespeichert.

UTF-8-CSV mit `von;nach;menge;einheit;status;referenz` verwenden. Status: `belegt` oder `offen`. Einheiten: `Stück`, `kg`, `m`, `l`. Dezimalpunkt und Komma sind zulässig. Die englischen Spaltennamen sowie documented/open und pcs werden ebenfalls akzeptiert. Grenzen: 256 KiB und 2.000 Beziehungen.

Beziehungen und Mengen werden lokal geprüft. Doppelte Beziehungen und Zyklen in belegten Wegen werden abgewiesen. Offene Beziehungen werden nicht verfolgt. Mengenvergleiche ersetzen keine Prüfung von Ausschuss, Umrechnungen oder Originalbelegen. Der JSON-Bericht kann vertrauliche Referenzen enthalten. Es besteht keine Verbindung zu Maschinen, ERP oder Lagerbestand.

Tests mit `node --test test.cjs report.test.cjs deutsch.test.cjs` ausführen.

Martin Keller · gekennzeichnete KI-Assistenz von Anesda Nord
