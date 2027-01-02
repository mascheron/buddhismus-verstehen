# Buddhismus verstehen

Interaktiver Grundkurs auf Deutsch und Englisch zu den Vier Edlen Wahrheiten und dem Edlen Achtfachen Pfad, als installierbare Web-App (PWA).

Live: https://vier-edle-wahrheiten.vercel.app

- **Kurs:** vierzehn Lektionen mit Illustrationen, interaktiven Übungen, persönlichen Fragen und Quiz
- **Meditieren:** 32 geführte Meditationen mit aufgenommener Stimme, Klangschale und elf Naturgeräuschen, laufen auch bei gesperrtem Handy weiter
- **Entspannung und Achtsamkeit:** je zehn geführte Übungen Progressive Muskelentspannung, Autogenes Training und Achtsamkeit mit dem höheren Selbst
- **Yoga und Chi Gong:** je zehn Übungen für Einsteiger mit animierter Figur und gesprochener Anleitung (indische und chinesische Traditionen, nicht Lehre des Buddha)
- **Chanten:** 30 bekannte Pali-Rezitationen mit deutscher Übertragung, Ton zum Mitsprechen und Mālā
- **Hare-Krishna-Verse:** 22 Mantras und Verse auf Sanskrit mit deutscher Übertragung und Ton (hinduistische Bhakti-Tradition, nicht Lehre des Buddha)
- **Weisheiten zum Chanten:** 30 kurze Verse zum Loslassen und Glücklichsein, eigene Texte sowie gemeinfreie Zeilen und Mantras mit Quelle, mit Ton
- **Mantras aus Tibet:** 50 berühmte Mantras und Gebete, vor allem aus Tibet, mit gezeichneten bewegten Bildern, Ton, tibetischer Schrift, Übersetzung, Bedeutung und innerem Bild
- **Ayurveda:** Alltagstipps zu Ernährung, Bewegung, Schlaf und Tagesablauf (eigene indische Tradition, nicht Lehre des Buddha)
- **Gelassenheit:** Übungen für den Umgang mit schwierigen Menschen
- **Üben:** 127 Weisheitskarten (gemischt oder der Reihe nach), gemischte Fragen, eigene Notizen

## Aufbau

Statische Seite ohne Build-Schritt und ohne externe Abhängigkeiten.

| Datei | Inhalt |
| --- | --- |
| `js/content.js` | Lektionen, Fragen, erste Karten |
| `js/karten.js` | Weitere Weisheitskarten |
| `js/meditationen.js`, `js/training.js`, `js/bewegung.js`, `js/chanten.js`, `js/krishna.js`, `js/weisheiten.js`, `js/mantras.js`, `js/ayurveda.js`, `js/funde.js` | Texte der übrigen Bereiche |
| `js/natur.js` | Naturgeräusche, im Browser errechnet (Worker), jedes Mal neu gewürfelt |
| `audio/`, `js/zeiten.js` | Aufnahmen und ihre Zeitmarken; wer Texte ändert, muss die Aufnahme neu erzeugen |
| `js/figur.js` | Gelenkfigur für Yoga und Chi Gong: Haltungen als Koordinaten, Übergänge werden errechnet |
| `js/art.js` | alle Illustrationen als SVG |
| `js/thangka.js` | die 50 Bilder zu den Mantras als SVG, Bewegung über die Klassen `tk-*` in `css/style.css` |
| `js/app.js` | Navigation und interaktive Bausteine |
| `js/sprache.js`, `js/en-*.js` | Umschalten zwischen Deutsch und Englisch (Menü, Einstellungen) und die englischen Wörterbücher |
| `css/style.css` | Gestaltung |
| `sw.js` | Offline-Betrieb; bei neuen Dateien die Liste ergänzen |

Eine Sitzung wird im Browser zu einer einzigen Tonspur zusammengesetzt (`spurBau` in `js/app.js`), damit sie im Hintergrund weiterläuft. Dafür müssen `med-`, `krishna-`, `weisheit-`, `mantra-`, `stille-48` und `gong-48` dasselbe Format haben: MP3, 48 kHz, mono, 64 kbit/s konstant, ohne Bit-Reservoir.

Deutsch ist der Grundtext. Die Wörterbücher `js/en-*.js` ordnen jedem deutschen Wortlaut die Übersetzung zu: Inhalte werden beim Start ersetzt, feste Texte in `js/app.js` stehen in `tr('…')` oder `` tr`…` ``. Wer einen deutschen Text ändert, ändert den Eintrag im Wörterbuch mit, sonst erscheint dort wieder Deutsch. Gesprochen wird nur auf Deutsch und im Original.

Chrome darf die Seite nicht selbst übersetzen (`notranslate` in `index.html`), sonst macht es aus der englischen Fassung wieder Deutsch.

Lokal starten: `python3 -m http.server`

Fortschritt und Notizen werden ausschließlich im Browser gespeichert (`localStorage`).

Schriften: Yatra One, Alegreya und Alegreya Sans, alle unter der SIL Open Font License. Tibetisch: „Kurs Tibet“, eine verkleinerte und deshalb umbenannte Fassung von Jomolhari (`fonts/OFL-Jomolhari.txt`). Neue tibetische Zeichen brauchen eine neu erzeugte Schriftdatei.

Stimmen: computererzeugt. Meditationen mit ElevenLabs (Modell Eleven v4, Stimme „Ela“), Sanskrit und Tibetisch ebenfalls mit ElevenLabs (Stimme „Hari Kavi“, Tibetisch nach Lautschrift), Pali mit Kokoro 82M (Apache 2.0). Die deutschen Übersetzungen der Chants (Dateien mit Endung `-de`) spricht ebenfalls „Ela“; der Schalter „Orig – DE“ in der Kopfzeile wählt zwischen beiden. Die Pali-Aussprache ist eine Annäherung über eine Hindi-Stimme. Kanonische Pali-Texte wurden mit der Mahāsaṅgīti-Ausgabe auf SuttaCentral abgeglichen.
