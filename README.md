# Buddhismus verstehen

Interaktiver Grundkurs auf Deutsch zu den Vier Edlen Wahrheiten und dem Edlen Achtfachen Pfad, als installierbare Web-App (PWA).

Live: https://vier-edle-wahrheiten.vercel.app

- **Kurs:** vierzehn Lektionen mit Illustrationen, interaktiven Übungen, persönlichen Fragen und Quiz
- **Meditieren:** 24 geführte Meditationen mit aufgenommener Stimme, Klangschale und Meeresrauschen
- **Chanten:** 30 bekannte Pali-Rezitationen mit deutscher Übertragung, Ton zum Mitsprechen und Mālā
- **Ayurveda:** Alltagstipps zu Ernährung, Bewegung, Schlaf und Tagesablauf (eigene indische Tradition, nicht Lehre des Buddha)
- **Gelassenheit:** Übungen für den Umgang mit schwierigen Menschen
- **Üben:** Weisheitskarten, gemischte Fragen, eigene Notizen

## Aufbau

Statische Seite ohne Build-Schritt und ohne externe Abhängigkeiten.

| Datei | Inhalt |
| --- | --- |
| `js/content.js` | Lektionen, Fragen, Karten |
| `js/meditationen.js`, `js/chanten.js`, `js/ayurveda.js`, `js/funde.js` | Texte der übrigen Bereiche |
| `audio/`, `js/zeiten.js` | Aufnahmen und ihre Zeitmarken; wer Texte ändert, muss die Aufnahme neu erzeugen |
| `js/art.js` | alle Illustrationen als SVG |
| `js/app.js` | Navigation und interaktive Bausteine |
| `css/style.css` | Gestaltung |
| `sw.js` | Offline-Betrieb; bei neuen Dateien die Liste ergänzen |

Lokal starten: `python3 -m http.server`

Fortschritt und Notizen werden ausschließlich im Browser gespeichert (`localStorage`).

Schriften: Yatra One, Alegreya und Alegreya Sans, alle unter der SIL Open Font License.

Stimmen: computererzeugt. Meditationen mit ElevenLabs (Modell Eleven v4, Stimme „Ela“), Pali mit Kokoro 82M (Apache 2.0). Die Pali-Aussprache ist eine Annäherung über eine Hindi-Stimme. Kanonische Pali-Texte wurden mit der Mahāsaṅgīti-Ausgabe auf SuttaCentral abgeglichen.
