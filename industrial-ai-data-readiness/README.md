# Maschinendaten vor der KI-Auswertung prüfen

[Interaktives Browserbeispiel ausprobieren](https://freezweb.github.io/maschinenmeldungen-lernen/industrial-ai-data-readiness/)

Dieses Offline-Beispiel von Anesda Nord verbindet Datenprüfung mit einer einfachen,
aus Trainingswerten gelernten linearen Referenz für Leistungsaufnahme bei gegebener
Maschinenlast. Sämtliche Daten sind erfunden. Es gibt keine Maschinenverbindung,
keine Buchung und keine automatische Prozessentscheidung.

Mit Node.js im Ordner ausführen

```sh
node --test readiness.test.mjs
node demo.mjs
```

Die Ereigniskennung gilt zusammen mit der Maschinenkennung. Identische Wiederholungen
werden einmal berücksichtigt, widersprüchliche Varianten vollständig zur Klärung
ausgeschlossen. Schlechte Qualität, fehlende Zeitbasis und ungültige Werte gehen
nicht in die Auswertung ein. Unbekannte Maschinen erhalten keine Bewertung.

Der lineare Fit verwendet ausschließlich die angegebenen Trainingsereignisse.
Die Demo markiert Abweichungen oberhalb von drei Trainings-RMSE oder 0,5 kW
(je nachdem, welcher Wert größer ist) zur Prüfung. Diese Schwelle ist ein
Beispielwert und keine validierte Anlagen- oder Sicherheitsgrenze. Reale Daten
erfordern unter anderem getrennte Validierungsdaten, geprüfte Einheiten,
Zeitbasis, Betriebszustände und fachlich festgelegte Grenzwerte.

[Individuelle Software und Schnittstellen von Anesda Nord](https://anesda-nord.de/individuelle-software)
