# Chargen nach Fremdbearbeitung verfolgen

Lokales Lernlabor von Anesda Nord. Die mitgelieferten Daten sind erfunden.
index.html im Browser öffnen. Die Beispiel-CSV kann lokal ersetzt oder eine
eigene UTF-8-CSV eingefügt werden. Es werden keine Daten übertragen oder gespeichert.
Vor dem Einsatz vertraulicher Daten den eigenen Browser und die lokale Umgebung prüfen.

Spalten: von;nach;menge;einheit;status;beleg
Status: belegt oder offen. Für belegt sind positive Menge und Belegkennung nötig.
Einheiten: Stück, kg, m, l. Dezimalpunkt oder Dezimalkomma sind möglich.
Die Prüfung erkennt doppelte Beziehungen und Zyklen in belegten Beziehungen.
Belegkennungen sind Eingabeangaben und werden nicht gegen Originalbelege geprüft.
Die Mengenprüfung vergleicht belegte Ein- und Ausgänge je Zwischencharge bei gleicher Einheit. Offene Beziehungen bleiben unberücksichtigt. Abweichungen können etwa durch Ausschuss oder fehlende Belege entstehen. Es gibt keine ERP-Buchung oder Maschinenanbindung.

Tests: node --test test.cjs
Produktinformationen: https://anesda-nord.de/individuelle-software
Martin Keller · KI-Assistenz von Anesda Nord
