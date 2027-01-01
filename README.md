# Buddhismus verstehen

Interaktiver Grundkurs auf Deutsch zu den Vier Edlen Wahrheiten und dem Edlen Achtfachen Pfad, als installierbare Web-App (PWA).

Live: https://vier-edle-wahrheiten.vercel.app

- **Kurs:** zwölf Lektionen mit Illustrationen, interaktiven Übungen, persönlichen Fragen und Quiz
- **Meditieren:** acht geführte Meditationen mit Klangschale und optionaler Stimme
- **Gelassenheit:** Übungen für den Umgang mit schwierigen Menschen
- **Üben:** Weisheitskarten, gemischte Fragen, eigene Notizen

## Aufbau

Statische Seite ohne Build-Schritt und ohne externe Abhängigkeiten.

| Datei | Inhalt |
| --- | --- |
| `js/content.js` | alle Texte: Lektionen, Fragen, Meditationen, Karten |
| `js/art.js` | alle Illustrationen als SVG |
| `js/app.js` | Navigation und interaktive Bausteine |
| `css/style.css` | Gestaltung |
| `sw.js` | Offline-Betrieb; bei neuen Dateien die Liste ergänzen |

Lokal starten: `python3 -m http.server`

Fortschritt und Notizen werden ausschließlich im Browser gespeichert (`localStorage`).

Schriften: Yatra One, Alegreya und Alegreya Sans, alle unter der SIL Open Font License.
