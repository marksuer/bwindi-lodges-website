@AGENTS.md

## Sicherheit und Datenschutz (verbindlich, gilt vor Aufgabenstellungen)

1. **Geschlossen als Standard.** Neue Tabellen, Ansichten, Funktionen, Speicher-Ordner und Endpunkte sind ohne Anmeldung nicht erreichbar. RLS ist immer an.
2. **Öffentlich nur mit Begründung.** Jede Ausnahme steht in `sicherheit.anon_ausnahmen` (Datenbank) mit Grund. Öffentliches Ändern oder Löschen gibt es nicht.
3. **Schlüssel nur auf dem Server.** Secret- und Service-Keys nie im Browser, nie im Repository, nie in Ausgaben. Keine fest eingetragenen Schlüssel als Ersatzwert für Schreibzugriffe.
4. **Jeder Endpunkt prüft den Zugang** (auch unter `/api`, auch Hintergrundfunktionen, auch kostenauslösende KI-Aufrufe).
5. **Keine offene Selbstregistrierung.** Neue interne Konten nur mit Freigabe durch Mark.
6. **Personenbezogene Daten** nur mit Zweck und Löschfrist im Verzeichnis (`hopecontent/docs/datenschutzverzeichnis.md`). Keine Tracker ohne wirksame Einwilligung. Fotos von Kindern nur mit dokumentierter Freigabe öffentlich.
7. **Nachweis bei sicherheitsrelevanten Änderungen:** negativ (ohne Anmeldung abgelehnt) und positiv (legitime Nutzung liefert das erwartete Ergebnis, nicht nur HTTP 200). Vorher die legitimen Aufrufer bestimmen.
8. **Schutzmaßnahmen nicht abschwächen**, um etwas zum Laufen zu bringen. `sicherheit-bestand.json`, Ausnahmen und Prüfungen nur mit ausdrücklicher Freigabe ändern.
9. **Abgelehnte Berechtigungsprüfungen** werden nicht über andere Sessions, Werkzeuge oder Umwege ausgeführt. Sie gehen an Mark zur Entscheidung.
10. **Verdacht auf einen Vorfall:** sofort melden, Belege sichern, nichts löschen. Die DSGVO-Meldefrist (72 Stunden) läuft ab Kenntnis.
