/* Kursinhalte. In jedem Quiz steht die richtige Antwort an erster Stelle; die App mischt sie. */
window.KURS = [
{
  id: 'erwachen', art: 'erwachen', titel: 'Der Mensch, der erwachte', pali: 'Buddha', deva: 'बुद्ध', farbe: '#5d4a78', min: 8,
  lead: 'Vor rund 2400 Jahren setzt sich ein Mann unter einen Baum und beschließt, erst wieder aufzustehen, wenn er das Leiden verstanden hat. Alles in diesem Kurs beginnt mit dieser Nacht.',
  teile: [
    { h: 'Ein Leben in sechs Stationen', tool: 'stationen', items: [
      ['Lumbinī', 'Der Wohlbehütete', 'Siddhattha Gotama wird im Gebiet des heutigen Nepal geboren, in eine angesehene Familie der Sakyer. Es fehlt ihm an nichts. Die Forschung setzt sein Leben meist ins 5. Jahrhundert vor Christus.'],
      ['Aufbruch', 'Die Frage, die nicht mehr weggeht', 'Die Überlieferung erzählt von vier Begegnungen: ein Alter, ein Kranker, ein Toter und ein Wanderasket. Mit 29 Jahren verlässt er sein Zuhause. Er will wissen, ob es mitten in Alter, Krankheit und Tod eine Freiheit gibt.'],
      ['Askese', 'Sechs Jahre Irrweg', 'Er lernt bei Meditationslehrern und hungert sich danach fast zu Tode. Das Ergebnis ist Schwäche, keine Freiheit. Er nimmt wieder Nahrung an und entdeckt den mittleren Weg, zwischen Genusssucht und Selbstquälerei.'],
      ['Bodhgayā', 'Die Nacht des Erwachens', 'Mit 35 Jahren sitzt er unter einem Feigenbaum. Als der Morgen kommt, sieht er klar, wie Leiden entsteht und wie es aufhört. Von da an heißt er Buddha, „der Erwachte“.'],
      ['Sārnāth', 'Die erste Lehrrede', 'Er sucht fünf frühere Gefährten auf und legt ihnen die Vier Edlen Wahrheiten dar. Damit, so heißt es, setzt er das Rad der Lehre in Gang.'],
      ['Kusinārā', 'Der Abschied', '45 Jahre zieht er lehrend durch Nordindien und spricht mit Königen, Bauern und Ausgestoßenen. Mit 80 stirbt er. Seine letzten Worte laut Überlieferung: Alles Gestaltete vergeht. Übt euch unermüdlich.']
    ] },
    { h: 'Kein Gott, kein Prophet', html: `<p>Der Buddha verstand sich als Mensch, der etwas entdeckt hat, das jeder prüfen kann. Er vergleicht sich mit einem Arzt: Er stellt eine Diagnose, nennt die Ursache, sagt, dass Heilung möglich ist, und gibt die Behandlung an. Einnehmen muss man die Medizin selbst.</p><p>Die Lehre lädt deshalb ein mit dem Wort <i>ehipassiko</i>: Komm und sieh selbst. Nimm jeden Satz dieses Kurses als Versuch, den du in deinem eigenen Leben machst.</p>` },
    { h: 'Worauf Buddhisten bauen', tool: 'karten', hint: 'Tippe eine Karte an, um sie umzudrehen.', items: [
      ['Buddha', 'Der Erwachte', 'Das Vorbild: Ein Mensch hat es geschafft. Und die Möglichkeit, dass auch in dir Klarheit steckt.'],
      ['Dhamma', 'Die Lehre', 'Wie die Dinge sind und der Weg, das zu sehen. Auf Sanskrit heißt sie Dharma.'],
      ['Saṅgha', 'Die Gemeinschaft', 'Menschen, die den Weg gehen und dich erinnern, wenn du ihn vergisst.']
    ], nach: '<p>Zusammen heißen sie die <b>Drei Juwelen</b>. „Zuflucht nehmen“ bedeutet, sich an ihnen auszurichten.</p>' },
    { frage: 'Welche Frage treibt dich gerade so um, dass du für die Antwort etwas ändern würdest?' }
  ],
  uebung: ['Ein Atemzug vor der Tür', 'Halte heute dreimal an einer Türschwelle an, bevor du weitergehst. Atme einmal bewusst ein und aus. Mehr ist es nicht. Genau so klein fängt es an.'],
  quiz: [
    ['Was bedeutet das Wort „Buddha“?', ['Der Erwachte', 'Der Auserwählte', 'Der Sohn Gottes', 'Der Allmächtige'], 'Buddha ist ein Titel, kein Name. Er kommt von der Wurzel <i>budh</i>, aufwachen, verstehen.'],
    ['Was ist der „mittlere Weg“?', ['Ein Weg zwischen Genusssucht und Selbstquälerei', 'Ein Kompromiss zwischen zwei Religionen', 'Die mittlere von drei Stufen der Mönchsweihe', 'Der Entschluss, sich nie festzulegen'], 'Siddhattha hatte beides erlebt, Luxus und Hunger. Keines von beiden machte ihn frei.'],
    ['Was meint „ehipassiko“?', ['Komm und sieh selbst', 'Glaube und gehorche', 'Schweige und leide', 'Gib alles weg'], 'Die Lehre will geprüft werden. Maßstab ist, ob sie in deinem Leben zu weniger Leiden führt.']
  ],
  quellen: ['SN 56.11, erste Lehrrede', 'MN 36, die Zeit der Askese und das Erwachen', 'DN 16, die letzten Tage']
},
{
  id: 'ueberblick', art: 'ueberblick', titel: 'Die Lehre auf einen Blick', pali: 'Dhamma', deva: 'धम्म', farbe: '#3f7a6c', min: 8,
  lead: 'Fünfundvierzig Jahre Lehrreden passen in ein paar Listen. Sie wurden so gebaut, dass man sie auswendig lernen kann. Hier bekommst du die Landkarte, bevor wir losgehen.',
  teile: [
    { h: 'Ein einziger Satz trägt alles', html: `<p>Der Buddha fasst seine Lehre einmal so zusammen: Früher wie heute lehre er nur das Leiden und das Ende des Leidens. Alles andere dient diesem Zweck. Auf Fragen wie die, ob die Welt ewig ist, gab er bewusst keine Antwort.</p><p>Dazu erzählt er von einem Mann, den ein vergifteter Pfeil trifft. Der Mann will den Pfeil erst herausziehen lassen, wenn er weiß, wer geschossen hat, aus welcher Familie der Schütze kommt und aus welchem Holz der Bogen war. Er stirbt, bevor er es erfährt. <b>Zieh erst den Pfeil heraus</b>, sagt der Buddha.</p>` },
    { h: 'Die Lehre in Zahlen', tool: 'karten', hint: 'Mönche lernen diese Listen auswendig. Dreh sie um und prüfe, was du schon kennst.', items: [
      ['3 Juwelen', 'Woran du dich hältst', 'Buddha, Dhamma und Saṅgha.'],
      ['3 Merkmale', 'Wie alles Bedingte ist', 'Vergänglich (anicca), unbefriedigend (dukkha) und ohne festen Kern (anattā).'],
      ['3 Gifte', 'Was den Geist trübt', 'Gier, Hass und Verblendung.'],
      ['4 Wahrheiten', 'Der Kern', 'Es gibt Leiden. Es hat eine Ursache. Es kann enden. Ein Weg führt dorthin.'],
      ['4 Verweilungen', 'Wie das Herz weit wird', 'Güte, Mitgefühl, Mitfreude und Gleichmut.'],
      ['5 Gruppen', 'Was wir „Ich“ nennen', 'Körper, Gefühl, Wahrnehmung, Willensregungen und Bewusstsein.'],
      ['5 Regeln', 'Die Übung im Alltag', 'Nicht töten, nicht stehlen, niemanden sexuell verletzen, nicht lügen, den Geist nicht berauschen.'],
      ['8 Pfadglieder', 'Der Weg', 'Ansicht, Absicht, Rede, Handeln, Lebenserwerb, Bemühen, Achtsamkeit, Sammlung.']
    ] },
    { h: 'Woher wir das wissen', html: `<p>Mehrere Jahrhunderte lang wurde die Lehre nur gesprochen und in Gruppen rezitiert. Im 1. Jahrhundert vor Christus schrieb man sie auf Sri Lanka auf Palmblätter. Die Sammlung heißt <b>Tipiṭaka</b>, „Dreikorb“:</p><ul><li><b>Vinaya</b>, die Regeln für Mönche und Nonnen</li><li><b>Sutta</b>, die Lehrreden des Buddha</li><li><b>Abhidhamma</b>, die systematische Analyse des Geistes</li></ul><p>In den Quellenangaben dieses Kurses stehen Kürzel wie <b>SN 56.11</b>. Sie nennen Sammlung und Nummer der Lehrrede: DN, MN, SN und AN sind die vier großen Sammlungen, Dhp ist das Dhammapada, eine Sammlung kurzer Verse.</p>` },
    { h: 'Ein Baum mit drei großen Ästen', tool: 'reiter', items: [
      ['Theravāda', '<p>Die „Lehre der Älteren“, verbreitet in Sri Lanka, Thailand, Myanmar, Laos und Kambodscha. Sie stützt sich auf den Pali-Kanon. <b>Dieser Kurs folgt vor allem ihr</b>, weil dort die Vier Wahrheiten und der Achtfache Pfad im Mittelpunkt stehen.</p>'],
      ['Mahāyāna', '<p>Das „große Fahrzeug“, verbreitet in China, Korea, Japan und Vietnam. Leitbild ist der Bodhisattva, der zum Wohl aller Wesen erwachen will. Auch Zen gehört dazu.</p>'],
      ['Vajrayāna', '<p>Das „Diamantfahrzeug“, vor allem in Tibet, Bhutan und der Mongolei. Es baut auf dem Mahāyāna auf und arbeitet viel mit Ritualen, Mantras und inneren Bildern.</p>']
    ] },
    { frage: 'Welchen Pfeil untersuchst du schon lange, statt ihn herauszuziehen?' }
  ],
  uebung: ['Eine Frage ruhen lassen', 'Such dir eine Grübelfrage, auf die es keine Antwort gibt, etwa „Warum ist dieser Mensch so?“. Immer wenn sie heute auftaucht, sag innerlich: „Erst der Pfeil.“ Dann tu das Nächste, was hilft.'],
  quiz: [
    ['Worum ging es dem Buddha nach eigener Aussage?', ['Um das Leiden und sein Ende', 'Um den Ursprung des Weltalls', 'Um die richtige Verehrung der Götter', 'Um den Aufbau eines Reiches'], 'Spekulationen ließ er liegen, wenn sie nicht zur Befreiung führen.'],
    ['Was ist der „Dreikorb“ (Tipiṭaka)?', ['Die Sammlung aus Ordensregeln, Lehrreden und Analyse', 'Die Almosenschale der Mönche', 'Ein Bild für Gier, Hass und Verblendung', 'Ein Fest zum Ende der Regenzeit'], 'Vinaya, Sutta und Abhidhamma bilden zusammen den Kanon.'],
    ['Was lehrt das Gleichnis vom vergifteten Pfeil?', ['Zuerst das Leiden lindern, statt alles erklären zu wollen', 'Man soll sich an jedem Schützen rächen', 'Schmerz ist immer eine Strafe', 'Ärzte sind überflüssig'], 'Auch beim Ärger über andere hilft das: Die Suche nach dem Warum kann endlos sein.']
  ],
  quellen: ['MN 22 und SN 22.86, „nur das Leiden und sein Ende“', 'MN 63, der vergiftete Pfeil']
},
{
  id: 'dukkha', art: 'dukkha', titel: 'Es gibt Leiden', zusatz: 'Die erste edle Wahrheit', pali: 'Dukkha', deva: 'दुक्ख', farbe: '#2f4a66', min: 10,
  lead: 'Die erste Wahrheit ist eine Erlaubnis. Du musst nicht mehr so tun, als wäre alles in Ordnung.',
  teile: [
    { h: 'Was dukkha wirklich meint', html: `<p>„Leben ist Leiden“ ist eine verbreitete, aber schiefe Übersetzung. Dukkha umfasst alles von Zahnweh bis zu dem leisen Gefühl, dass irgendetwas fehlt. Ein altes Bild dafür ist ein Rad, das nicht rund läuft: Man kommt voran, aber es holpert.</p><p>In seiner ersten Lehrrede wird der Buddha sehr konkret. Er zählt Geburt, Alter und Tod auf, dann drei Erfahrungen, die jeder kennt:</p><ul><li>mit dem zusammen sein, was man <b>nicht</b> mag</li><li>getrennt sein von dem, was man liebt</li><li>nicht bekommen, was man will</li></ul><p>Der schwierige Nachbar, die zerbrochene Beziehung, die Entschuldigung, die nie kommt: Das alles steht schon in der ersten Lehrrede. Du machst nichts falsch, wenn es wehtut.</p>` },
    { h: 'Drei Schichten', tool: 'reiter', items: [
      ['Schmerz', '<p><i>Dukkha-dukkha</i>, das offensichtliche Leiden: Krankheit, Verlust, ein verletzendes Wort.</p>'],
      ['Wandel', '<p><i>Vipariṇāma-dukkha</i>, das Leiden durch Veränderung. Auch das Schöne trägt es in sich, weil es nicht bleibt. Der letzte Urlaubstag fühlt sich schon am Morgen anders an.</p>'],
      ['Bedingtheit', '<p><i>Saṅkhāra-dukkha</i>, das feinste Leiden: Unser Leben hängt an unzähligen Bedingungen, die wir nicht im Griff haben. Nichts davon gibt letzten Halt.</p>']
    ] },
    { h: 'Die zwei Pfeile', html: `<p>Ein Mensch wird von einem Pfeil getroffen. Das tut weh. Dann trifft ihn ein zweiter Pfeil, und den schießt er selbst ab: der Groll, das Grübeln, das „Immer passiert mir das“.</p><p>Den ersten Pfeil können wir oft nicht verhindern. Beim zweiten haben wir eine Wahl. Diese Unterscheidung ist das wichtigste Werkzeug für schwierige Begegnungen.</p>`, tool: 'pfeile', items: [
      ['Der Nachbar hat ohne Gruß weggeschaut.', 1, 'Das ließe sich filmen. Ein Ereignis.'],
      ['Er macht das nur, um mich zu demütigen.', 2, 'Eine Deutung. Vielleicht stimmt sie, aber sehen kannst du sie nicht.'],
      ['Mein Magen zieht sich zusammen.', 1, 'Der Körper reagiert. Das ist direkte Erfahrung.'],
      ['Ich werde mich nie davon erholen.', 2, 'Ein Gedanke über die Zukunft, der jetzt wehtut.'],
      ['In der Nachricht steht: „Du bist schuld.“', 1, 'Die Worte stehen da. Was du daraus machst, kommt danach.'],
      ['Das beweist, dass ich versagt habe.', 2, 'Der zweite Pfeil richtet sich oft gegen uns selbst.']
    ] },
    { frage: 'Denk an eine schwierige Begegnung der letzten Wochen. Was war der erste Pfeil? Und wie lautete der Satz, mit dem du den zweiten abgeschossen hast?' }
  ],
  uebung: ['Ein Satz für den Tag', 'Wenn heute etwas wehtut oder nervt, sag leise: „So fühlt sich Leiden an.“ Nichts reparieren, nichts erklären. Der Buddha nennt als Aufgabe der ersten Wahrheit, sie zu <b>verstehen</b>.'],
  quiz: [
    ['Welche Beschreibung trifft „dukkha“ am besten?', ['Alles Unbefriedigende, vom Schmerz bis zur leisen Unruhe', 'Ausschließlich starke körperliche Schmerzen', 'Eine Strafe für falsches Verhalten', 'Die Überzeugung, dass das Leben sinnlos ist'], 'Der Begriff ist viel weiter als unser Wort „Leiden“.'],
    ['Was ist der „zweite Pfeil“?', ['Unsere eigene Reaktion, die zum Schmerz noch Leiden hinzufügt', 'Die nächste Gemeinheit des anderen', 'Der körperliche Schmerz nach einer Verletzung', 'Das Mitgefühl mit einem Fremden'], 'Der erste Pfeil trifft uns. Den zweiten schießen wir selbst ab.'],
    ['Was soll man mit der ersten Wahrheit tun?', ['Sie verstehen', 'Sie verdrängen', 'Sie bekämpfen', 'Sie anbeten'], 'Zu jeder Wahrheit gehört eine Aufgabe: Leiden verstehen, die Ursache loslassen, das Aufhören verwirklichen, den Weg entfalten.']
  ],
  quellen: ['SN 56.11, Definition von dukkha', 'SN 36.6, die zwei Pfeile', 'SN 38.14, drei Arten des Leidens']
},
{
  id: 'ursache', art: 'ursache', titel: 'Leiden hat eine Ursache', zusatz: 'Die zweite edle Wahrheit', pali: 'Taṇhā', deva: 'तण्हा', farbe: '#9c3a20', min: 10,
  lead: 'Der Buddha nennt die Ursache „Durst“. Er meint das Festbeißen: Es muss so sein. Es darf nicht so sein.',
  teile: [
    { h: 'Drei Arten von Durst', tool: 'reiter', items: [
      ['Haben wollen', '<p><i>Kāma-taṇhā</i>, der Durst nach angenehmen Erfahrungen. Noch ein Blick aufs Handy, noch ein Stück, noch eine Bestätigung.</p><p><b>Mit schwierigen Menschen:</b> „Ich will, dass sie endlich einsieht, was sie getan hat.“</p>'],
      ['Jemand sein wollen', '<p><i>Bhava-taṇhā</i>, der Durst nach Werden. Wir wollen jemand Bestimmtes sein und bleiben.</p><p><b>Mit schwierigen Menschen:</b> „Ich muss als der Vernünftige dastehen.“</p>'],
      ['Weg haben wollen', '<p><i>Vibhava-taṇhā</i>, der Durst nach Nichtsein. Etwas soll verschwinden, manchmal auch wir selbst aus der Situation.</p><p><b>Mit schwierigen Menschen:</b> „Der soll einfach wegziehen.“</p>']
    ], nach: '<p>Gesunde Wünsche sind damit nicht gemeint. Der Wunsch, freundlicher zu werden oder sicher zu leben, heißt <i>chanda</i> und gehört zum Weg. Durst erkennst du an der Enge: am „Muss“.</p>' },
    { h: 'Wie aus einem Blick ein Streit wird', html: '<p>Zwischen einem Ereignis und unserer Reaktion liegt eine Kette. Sie läuft meist in Sekunden ab. Geh sie einmal langsam durch.</p>', tool: 'stationen', items: [
      ['Kontakt', 'Etwas passiert', 'Das Handy leuchtet auf. Du siehst den Namen. Mehr ist noch nicht geschehen.'],
      ['Gefühl', 'Angenehm, unangenehm oder neutral', 'Im Bauch wird es eng. Auf dieser Stufe ist es nur ein „unangenehm“. Es kommt von selbst, du hast es nicht gewählt.'],
      ['Die Lücke', 'Hier sitzt deine Freiheit', 'Wenn du das Unangenehme bemerkst und einen Atemzug lang nichts tust, muss die Kette nicht weiterlaufen. Alle Übungen in diesem Kurs machen diese Lücke größer.'],
      ['Durst', 'Das soll weg!', 'Ohne Lücke springt der Geist sofort an: Ich will das nicht. Ich will Recht haben. Ich will, dass es aufhört.'],
      ['Ergreifen', 'Die Geschichte wird fest', 'Jetzt erzählst du dir, wie sie „immer schon“ war, suchst Beweise und formulierst im Kopf die Antwort.'],
      ['Werden', 'Du bist der Streit', 'Du tippst die Nachricht ab. Für die nächsten Stunden bist du „der, mit dem man das nicht machen kann“. Und die nächste Runde ist schon angelegt.']
    ] },
    { h: 'Das Feuer und sein Brennstoff', html: `<p>Gier, Hass und Verblendung heißen die drei Gifte oder die drei Feuer. Ein Feuer brennt, solange jemand Holz nachlegt. Groll braucht Wiederholung: das Gespräch noch einmal durchspielen, die schlagfertige Antwort üben, anderen davon erzählen.</p><p>Der Gelehrte Buddhaghosa beschreibt es drastisch: Wer im Zorn einen anderen treffen will, greift nach glühender Kohle. Zuerst verbrennt er sich selbst die Hand.</p><p>Die zweite Wahrheit ist keine Schuldzuweisung. Was andere dir angetan haben, bleibt ihre Tat. Sie zeigt dir nur, an welcher Stelle du selbst etwas in der Hand hast.</p>` },
    { frage: 'Wie lautet dein „Muss“ bei dem Menschen, der dir am meisten zu schaffen macht? Vervollständige: „Er oder sie muss endlich …“' }
  ],
  uebung: ['Kein Holz nachlegen', 'Ertappe dich heute dabei, wie du ein altes Gespräch im Kopf abspielst. Sag „Holz“ und spüre beide Füße auf dem Boden. Du musst den Gedanken nicht wegdrücken, nur nichts nachlegen.'],
  quiz: [
    ['Wie nennt der Buddha die Ursache des Leidens?', ['Taṇhā, den Durst', 'Kamma, das Schicksal', 'Saṅgha, die anderen', 'Sati, die Achtsamkeit'], 'Durst ist das Festhalten und Wegstoßen, das „Es muss“.'],
    ['An welcher Stelle der Kette liegt die Freiheit?', ['Zwischen Gefühl und Durst', 'Zwischen Ereignis und Kontakt', 'Zwischen Ergreifen und Werden', 'Erst nach dem Streit'], 'Ereignis und erstes Gefühl kommen von selbst. Danach gibt es einen Spalt.'],
    ['Ist jeder Wunsch Durst?', ['Nein, heilsame Wünsche gehören zum Weg', 'Ja, man soll gar nichts mehr wollen', 'Ja, außer dem Wunsch nach Essen', 'Nein, aber Wünsche nach Freiheit sind es'], 'Chanda, das heilsame Streben, trägt die Übung sogar.']
  ],
  quellen: ['SN 56.11, drei Arten des Durstes', 'SN 12.2, bedingtes Entstehen', 'SN 35.28, die Feuerpredigt', 'Visuddhimagga IX, die glühende Kohle']
},
{
  id: 'aufhoeren', art: 'aufhoeren', titel: 'Leiden kann enden', zusatz: 'Die dritte edle Wahrheit', pali: 'Nirodha', deva: 'निरोध', farbe: '#b05a6e', min: 8,
  lead: 'Die dritte Wahrheit ist die gute Nachricht: Was durch Bedingungen entsteht, hört auf, wenn die Bedingungen wegfallen.',
  teile: [
    { h: 'Nibbāna, das Verlöschen', html: `<p><i>Nibbāna</i>, auf Sanskrit <i>Nirvāṇa</i>, heißt „verlöschen“. Gemeint ist das Feuer von Gier, Hass und Verblendung. Ausgelöscht wird der Brand, nicht der Mensch. Der Buddha hat danach noch 45 Jahre gelehrt, gegessen, geschlafen und im Alter Rückenschmerzen gehabt.</p><p>In den Texten heißt es auch Frieden, Kühle, Zuflucht, das andere Ufer. Genau beschreiben lässt es sich nicht, wohl aber kosten.</p>` },
    { h: 'Der kleine Geschmack davon', html: `<p>Vollständige Befreiung ist das Ziel des Weges. Kleine Momente des Aufhörens kennst du aber längst: wenn du merkst, dass du seit einer Stunde nicht an den Streit gedacht hast. Wenn du eine Antwort schreibst, sie löschst und aufatmest. Diese Momente übersehen wir leicht, weil nichts Lautes geschieht.</p>` },
    { h: 'Probier es mit der Hand', html: '<p>Loslassen versteht der Körper schneller als der Kopf. Balle beim Halten wirklich eine Faust und denk dabei an etwas, das du festhältst.</p>', tool: 'faust' },
    { h: 'Was Loslassen nicht ist', tool: 'karten', hint: 'Vier Missverständnisse. Was steckt dahinter?', items: [
      ['„Es ist mir egal“', 'Gleichgültigkeit?', 'Nein. Loslassen heißt, den Griff zu lösen. Die Sache darf dir wichtig bleiben.'],
      ['„Es war nicht schlimm“', 'Verharmlosen?', 'Nein. Der erste Pfeil war echt. Du hörst nur auf, in der Wunde zu bohren.'],
      ['„Ich lasse alles zu“', 'Keine Grenzen?', 'Nein. Du kannst klar Nein sagen, Abstand halten oder einen Anwalt einschalten, ohne zu hassen.'],
      ['„Wir vertragen uns“', 'Versöhnung?', 'Nicht unbedingt. Versöhnung braucht zwei Menschen. Loslassen braucht nur dich.']
    ] },
    { frage: 'Wie würde sich ein ganz normaler Dienstag anfühlen, wenn du den Groll gegen diesen einen Menschen nicht mehr tragen müsstest?' }
  ],
  uebung: ['Das Aufhören bemerken', 'Achte heute auf Enden: das Ende eines Geräuschs, eines Ausatmens, eines Ärgers. Bleib zwei Sekunden länger dort. Die Aufgabe der dritten Wahrheit ist, das Aufhören selbst zu <b>erfahren</b>.'],
  quiz: [
    ['Was verlöscht im Nibbāna?', ['Gier, Hass und Verblendung', 'Der Mensch selbst', 'Alle Gefühle und Erinnerungen', 'Die Welt ringsum'], 'Der Brand erlischt, nicht der Mensch.'],
    ['Warum kann Leiden überhaupt enden?', ['Weil es von Bedingungen abhängt', 'Weil die Zeit alle Wunden heilt', 'Weil ein Gott es wegnimmt', 'Weil es nur eingebildet ist'], 'Was bedingt entsteht, vergeht mit seinen Bedingungen.'],
    ['Welcher Satz passt zum Loslassen?', ['Ich setze eine Grenze, ohne zu hassen', 'Mir ist ab jetzt alles egal', 'Eigentlich ist gar nichts passiert', 'Wir müssen uns unbedingt versöhnen'], 'Loslassen und klare Grenzen passen gut zusammen.']
  ],
  quellen: ['SN 56.11, das Aufhören des Durstes', 'SN 38.1, Nibbāna als Ende von Gier, Hass und Verblendung']
},
{
  id: 'weg', art: 'weg', titel: 'Es gibt einen Weg', zusatz: 'Die vierte edle Wahrheit', pali: 'Magga', deva: 'मग्ग', farbe: '#b24d18', min: 9,
  lead: 'Der Edle Achtfache Pfad ist die Behandlung, die der Arzt verschreibt. Acht Glieder, die wie Speichen in einer Nabe zusammenlaufen.',
  teile: [
    { h: 'Dreh das Rad', html: '<p>Das Rad mit acht Speichen ist das älteste Zeichen der Lehre. Tippe auf eine Speiche.</p>', tool: 'rad' },
    { h: 'Keine Treppe', html: `<p>Man arbeitet die acht Glieder nicht der Reihe nach ab. Sie stützen sich gegenseitig. Wer weniger lügt, sitzt ruhiger in der Meditation. Wer ruhiger sitzt, merkt früher, wann eine Lüge kommt.</p><p>Das Wort <i>sammā</i> vor jedem Glied wird meist mit „recht“ übersetzt. Es bedeutet auch stimmig und vollständig, wie ein gut gestimmtes Instrument. Der Buddha erklärte das einmal einem Mönch, der früher Laute gespielt hatte: Sind die Saiten zu straff, klingt es nicht. Sind sie zu locker, auch nicht.</p>` },
    { h: 'Drei Übungsfelder', tool: 'reiter', items: [
      ['Weisheit', '<p><i>Paññā</i>: rechte Ansicht und rechte Absicht. Du siehst klarer, was Leiden schafft, und richtest dein Herz danach aus.</p>'],
      ['Ethik', '<p><i>Sīla</i>: rechte Rede, rechtes Handeln, rechter Lebenserwerb. Du hörst auf, Schaden anzurichten. Das beruhigt das Gewissen und die Beziehungen.</p>'],
      ['Sammlung', '<p><i>Samādhi</i>: rechtes Bemühen, rechte Achtsamkeit, rechte Sammlung. Du trainierst den Geist, damit er auch unter Druck klar bleibt.</p>']
    ] },
    { h: 'Vier Wahrheiten, vier Aufgaben', html: `<table><tr><th>Wahrheit</th><th>Aufgabe</th><th>Im Streit mit jemandem</th></tr><tr><td>Leiden</td><td>verstehen</td><td>Das tut gerade weh.</td></tr><tr><td>Ursache</td><td>loslassen</td><td>Mein „Muss“ macht es enger.</td></tr><tr><td>Aufhören</td><td>erfahren</td><td>Kurz war es gerade weit.</td></tr><tr><td>Weg</td><td>entfalten</td><td>Was ist jetzt ein guter Schritt?</td></tr></table>` },
    { frage: 'Welche der acht Speichen ist bei dir gerade stark? Und bei welcher holpert das Rad?' }
  ],
  uebung: ['Eine Speiche pro Tag', 'Wähle für heute ein einziges Pfadglied und schreib es auf einen Zettel. Lies ihn, wann immer du auf die Uhr schaust.'],
  quiz: [
    ['In welche drei Felder gliedert sich der Pfad?', ['Weisheit, Ethik und Sammlung', 'Körper, Seele und Geist', 'Glaube, Liebe und Hoffnung', 'Askese, Gebet und Opfer'], 'Auf Pali heißen sie paññā, sīla und samādhi.'],
    ['Wie geht man den Achtfachen Pfad?', ['Alle Glieder zugleich, sie stützen einander', 'Streng der Reihe nach von eins bis acht', 'Nur als Mönch oder Nonne', 'Man wählt ein Glied und lässt den Rest weg'], 'Darum das Bild des Rades: Fehlt eine Speiche, holpert es.'],
    ['Was lehrt das Gleichnis von der Laute?', ['Üben braucht das richtige Maß an Spannung', 'Musik lenkt von der Lehre ab', 'Je straffer die Saiten, desto besser', 'Nur Begabte erreichen das Ziel'], 'Zu viel Druck macht unruhig, zu wenig macht träge.']
  ],
  quellen: ['SN 45.8, Definition der acht Glieder', 'MN 44, die drei Übungsfelder', 'AN 6.55, das Gleichnis von der Laute']
},
{
  id: 'weisheit', art: 'weisheit', titel: 'Klar sehen', zusatz: 'Pfadglieder 1 und 2', pali: 'Paññā', deva: 'पञ्ञा', farbe: '#2f6f8c', min: 9,
  lead: 'Rechte Ansicht ist die Landkarte, rechte Absicht die Richtung, in die du losgehst.',
  teile: [
    { h: '1. Rechte Ansicht', html: `<p><i>Sammā diṭṭhi</i> heißt, die Vier Wahrheiten auf das eigene Leben anzuwenden. Dazu gehört, dass Taten Folgen haben. <i>Kamma</i> bedeutet wörtlich „Tat“, und der Buddha meint damit die Absicht dahinter. Jede Handlung macht es wahrscheinlicher, dass du wieder so handelst.</p><p>Kamma ist kein Schicksal und keine kosmische Strafe. Es sagt auch nicht, dass Menschen an ihrem Unglück selbst schuld sind. Der Buddha nennt ausdrücklich weitere Ursachen, zum Beispiel Krankheit, Wetter und das Verhalten anderer.</p>` },
    { h: 'Die Aussicht wechseln', html: '<p>Dieselbe Szene, drei Höhen: Dein Nachbar stellt schon wieder sein Auto vor deine Einfahrt.</p>', tool: 'reiter', items: [
      ['Im Tal', '<p>„Er macht das mit Absicht. Typisch. Ich bin ihm völlig egal.“</p><p>Von hier siehst du nur ihn und dich.</p>'],
      ['Am Hang', '<p>„Ich bin wütend. Ich will respektiert werden. Ich weiß nicht, warum er so parkt.“</p><p>Von hier siehst du auch deinen eigenen Geist.</p>'],
      ['Auf dem Gipfel', '<p>„Ein Mensch, von eigenen Sorgen und Gewohnheiten getrieben, trifft auf einen anderen mit seinen Sorgen und Gewohnheiten. Das Auto muss trotzdem weg. Ich klingle und sage es ruhig.“</p><p>Von hier siehst du Ursachen statt Feinde und handelst trotzdem.</p>']
    ] },
    { h: '2. Rechte Absicht', html: `<p><i>Sammā saṅkappa</i> kennt drei Richtungen. Jede ist ein Gegengewicht:</p><ul><li><b>Loslassen</b> statt Greifen</li><li><b>Wohlwollen</b> statt Übelwollen</li><li><b>Nichtschaden</b> statt Grausamkeit</li></ul><p>Vor einem schwierigen Gespräch lohnt sich die Frage: Was will ich wirklich? Gewinnen, bestrafen oder etwas lösen? Bist du unsicher, warte noch.</p>` },
    { frage: 'Stell dir vor, du siehst den letzten Streit von einem Berggipfel aus. Was treibt den anderen an? Was treibt dich an?' }
  ],
  uebung: ['Die Absicht vor dem Klick', 'Bevor du heute eine Nachricht an einen schwierigen Menschen schickst, leg das Handy kurz hin und beende den Satz: „Ich schreibe das, damit …“'],
  quiz: [
    ['Was bedeutet „kamma“ wörtlich?', ['Tat', 'Schicksal', 'Strafe', 'Seele'], 'Entscheidend ist die Absicht, mit der wir handeln.'],
    ['Welche drei Absichten gehören zum Pfad?', ['Loslassen, Wohlwollen und Nichtschaden', 'Gehorsam, Armut und Keuschheit', 'Erfolg, Ansehen und Ruhe', 'Recht haben, Recht bekommen, vergeben'], 'Sie wirken gegen Greifen, Übelwollen und Grausamkeit.'],
    ['Was heißt „rechte Ansicht“ im Streit?', ['Ursachen sehen und trotzdem handeln', 'Dem anderen innerlich Recht geben', 'Alles hinnehmen, weil es Kamma ist', 'Herausfinden, wer schuld ist'], 'Verstehen und Handeln schließen sich nicht aus.']
  ],
  quellen: ['SN 45.8, Ansicht und Absicht', 'AN 6.63, Kamma ist Absicht', 'SN 36.21, weitere Ursachen von Leid', 'MN 19, zwei Arten von Gedanken']
},
{
  id: 'ethik', art: 'ethik', titel: 'Gut miteinander leben', zusatz: 'Pfadglieder 3, 4 und 5', pali: 'Sīla', deva: 'सील', farbe: '#8d4a6a', min: 10,
  lead: 'Ethik ist im Buddhismus kein Gebot von oben. Sie ist ein Schutz, für andere und für deinen eigenen Schlaf.',
  teile: [
    { h: '3. Rechte Rede', html: `<p><i>Sammā vācā</i> lässt vier Dinge weg: Lügen, Zwietracht, verletzende Worte und leeres Gerede. Der Buddha nennt fünf Prüfsteine für gute Rede. Nimm eine Nachricht, die du gern abschicken würdest, und leg sie an.</p>`, tool: 'rede' },
    { h: '4. Rechtes Handeln', html: `<p><i>Sammā kammanta</i>: nicht töten, nicht nehmen, was nicht gegeben ist, niemanden sexuell verletzen. Für Menschen im Alltag werden daraus die <b>fünf Übungsregeln</b>, zu denen auch wahrhaftige Rede und ein klarer, nicht berauschter Geist gehören.</p><p>Sie sind als Übung formuliert: „Ich nehme die Übung auf mich …“ Wer eine bricht, fängt wieder an.</p>` },
    { h: '5. Rechter Lebenserwerb', html: `<p><i>Sammā ājīva</i> fragt, wovon du lebst und wer den Preis dafür zahlt. Der Buddha rät Laien von fünf Geschäften ab: Handel mit Waffen, Menschen, Fleisch, Rauschmitteln und Gift. Auf heute übertragen: Muss jemand getäuscht oder geschädigt werden, damit mein Geschäft läuft?</p>` },
    { h: 'Die Beleidigung, die niemand annimmt', html: `<p>Ein Mann beschimpft den Buddha wüst. Der fragt zurück: „Wenn du Gäste hast und ihnen Essen anbietest und sie nehmen es nicht, wem gehört es dann?“ – „Dann gehört es wieder mir.“ – „So ist es auch mit deinen Beschimpfungen. Ich nehme sie nicht an. Sie gehören dir.“</p><p>Der Buddha schweigt hier nicht und schluckt nichts hinunter. Er bleibt freundlich, spricht es klar aus und lässt den Teller stehen.</p>` },
    { frage: 'Welche Beleidigung oder welchen Vorwurf trägst du noch mit dir herum, obwohl du den Teller längst hättest stehen lassen können?' }
  ],
  uebung: ['Ein Tag ohne Reden über Abwesende', 'Sprich heute nicht schlecht über Menschen, die nicht dabei sind. Beobachte, wann der Impuls kommt und was du dir davon versprichst.'],
  quiz: [
    ['Was gehört zur rechten Rede?', ['Wahr, sanft, hilfreich und zur rechten Zeit sprechen', 'Immer alles sagen, was man denkt', 'Konflikte grundsätzlich verschweigen', 'Nur über die Lehre sprechen'], 'Der fünfte Prüfstein ist ein wohlwollender Geist.'],
    ['Wie versteht der Buddhismus die fünf Regeln?', ['Als Übungen, die man freiwillig aufnimmt', 'Als Gebote mit göttlicher Strafe', 'Als Regeln nur für Mönche', 'Als Prüfung vor der Wiedergeburt'], 'Es geht um Training, nicht um Sünde.'],
    ['Was macht der Buddha mit der Beschimpfung?', ['Er nimmt sie nicht an', 'Er beschimpft zurück', 'Er entschuldigt sich', 'Er verlangt eine Entschuldigung'], 'Sie bleibt bei dem, der sie mitgebracht hat.']
  ],
  quellen: ['SN 45.8, Rede, Handeln, Lebenserwerb', 'AN 5.198, fünf Merkmale guter Rede', 'AN 5.177, fünf Geschäfte', 'SN 7.2, das Gleichnis vom Gastmahl']
},
{
  id: 'sammlung', art: 'sammlung', titel: 'Den Geist üben', zusatz: 'Pfadglieder 6, 7 und 8', pali: 'Samādhi', deva: 'समाधि', farbe: '#1f5a70', min: 11,
  lead: 'Ein ungeübter Geist springt wie ein Affe von Ast zu Ast. Die letzten drei Glieder geben ihm einen Platz zum Sitzen.',
  teile: [
    { h: '6. Rechtes Bemühen', html: `<p><i>Sammā vāyāma</i> behandelt den Geist wie einen Garten. Es gibt vier Arbeiten:</p><ul><li>Unkraut gar nicht erst säen</li><li>Unkraut, das schon wächst, ausziehen</li><li>Gute Samen säen</li><li>Was gut wächst, pflegen</li></ul><p>Für hartnäckige Gedanken, etwa Groll, nennt der Buddha mehrere Mittel, die man nacheinander probiert:</p>`, tool: 'reiter', items: [
      ['Ersetzen', '<p>Wie ein Handwerker einen groben Keil mit einem feinen heraustreibt: Lenk den Geist auf etwas Heilsames, zum Beispiel auf einen Menschen, der dir gutgetan hat.</p>'],
      ['Preis ansehen', '<p>Frag ehrlich: Was kostet mich dieser Gedanke? Schlaf, Appetit, den Abend mit Freunden?</p>'],
      ['Weglassen', '<p>Schenk ihm keine Aufmerksamkeit, so wie man den Blick abwendet.</p>'],
      ['Verlangsamen', '<p>Wie jemand, der rennt und merkt, dass er auch gehen könnte, und dann, dass er stehen könnte: Geh dem Gedanken Schritt für Schritt zu seinem Ursprung nach.</p>']
    ] },
    { h: '7. Rechte Achtsamkeit', html: '<p><i>Sammā sati</i> heißt, da zu sein und zu wissen, was gerade geschieht. Die klassische Anleitung nennt vier Felder. Lies sie nicht nur, sondern prüf sie sofort:</p>', tool: 'stationen', items: [
      ['Körper', 'Was spürst du gerade?', 'Füße am Boden, Gewicht im Sitz, der Atem. Der Körper ist immer in der Gegenwart. Darum beginnt die Übung hier.'],
      ['Gefühl', 'Angenehm, unangenehm, neutral?', 'Bleib bei dieser einfachen Tönung. Keine Geschichte dazu.'],
      ['Geist', 'Welches Wetter herrscht innen?', 'Eng oder weit, müde oder wach, mit Ärger oder ohne? Man sagt „Da ist Ärger“ und nicht „Ich bin Ärger“.'],
      ['Geistesobjekte', 'Welches Muster läuft?', 'Erkennst du etwas aus der Lehre wieder? Ein „Muss“? Einen zweiten Pfeil? Das ist Einsicht in Aktion.']
    ] },
    { h: '8. Rechte Sammlung', html: `<p><i>Sammā samādhi</i> ist das Ruhen auf einer Sache, oft dem Atem. Mit viel Übung können tiefe Zustände entstehen, die vier <i>Jhānas</i>. Sie reichen von freudiger Versenkung bis zu stillem Gleichmut.</p><p>Für den Anfang genügt: sitzen, atmen, abschweifen, es merken, freundlich zurückkommen. Das Zurückkommen ist keine Störung der Übung, es <b>ist</b> die Übung.</p><p><a class="knopf" href="#/meditation/atem">Zur Atem-Meditation</a></p>` },
    { frage: 'Schließ für drei Atemzüge die Augen. Welches Wetter herrscht gerade in dir?' }
  ],
  uebung: ['Fünf Minuten am selben Ort', 'Setz dich sieben Tage lang jeden Tag fünf Minuten hin, möglichst zur gleichen Zeit und am gleichen Platz. Ob es „gut“ war, spielt keine Rolle.'],
  quiz: [
    ['Was sind die vier Felder der Achtsamkeit?', ['Körper, Gefühl, Geist und Geistesobjekte', 'Sehen, Hören, Riechen und Schmecken', 'Morgen, Mittag, Abend und Nacht', 'Vergangenheit, Gegenwart, Zukunft und Ewigkeit'], 'So steht es in der Satipaṭṭhāna-Lehrrede.'],
    ['Du schweifst beim Meditieren ab. Was nun?', ['Es bemerken und freundlich zurückkommen', 'Die Sitzung abbrechen und neu anfangen', 'Die Gedanken mit aller Kraft unterdrücken', 'Sich ärgern, damit es nicht wieder passiert'], 'Das Bemerken ist schon der wache Moment.'],
    ['Was gehört zum rechten Bemühen?', ['Heilsames pflegen und Unheilsames nicht nähren', 'So lange sitzen, bis es wehtut', 'Möglichst wenig schlafen', 'Alle Gefühle abschalten'], 'Vier Arbeiten im Garten: vorbeugen, jäten, säen, pflegen.']
  ],
  quellen: ['SN 45.8, Bemühen, Achtsamkeit, Sammlung', 'MN 10, die Grundlagen der Achtsamkeit', 'MN 20, Umgang mit hartnäckigen Gedanken', 'SN 47.10 und MN 118, Sammlung mit dem Atem']
},
{
  id: 'vergaenglich', art: 'vergaenglich', titel: 'Alles ist im Fluss', pali: 'Anicca', deva: 'अनिच्च', farbe: '#a8481c', min: 9,
  lead: 'Drei Merkmale hat alles, was entsteht. Wer sie nicht nur weiß, sondern sieht, dem fällt das Loslassen leichter.',
  teile: [
    { h: 'Die drei Merkmale', tool: 'reiter', items: [
      ['Vergänglich', '<p><i>Anicca</i>. Nichts bleibt, wie es ist. Der Ärger von heute Morgen hat sich schon verändert. Auch der Mensch, der dich verletzt hat, ist nicht mehr genau der von damals. Und du auch nicht.</p>'],
      ['Unbefriedigend', '<p><i>Dukkha</i>. Was sich ständig ändert, kann keinen endgültigen Halt geben. Wer es trotzdem verlangt, wird enttäuscht.</p>'],
      ['Nicht-Selbst', '<p><i>Anattā</i>. In nichts findet sich ein fester, unabhängiger Kern, der alles steuert. Es gibt dich, aber als Fluss, nicht als Stein.</p>']
    ] },
    { h: 'Woraus besteht „Ich bin wütend“?', html: '<p>Der Buddha zerlegt das, was wir „Ich“ nennen, in fünf Gruppen, die <i>khandhas</i>. Nimm den Satz auseinander und schau, was von ihm übrig bleibt.</p>', tool: 'stationen', items: [
      ['Körper', 'rūpa', 'Heißes Gesicht, enger Kiefer, schneller Puls.'],
      ['Gefühl', 'vedanā', 'Unangenehm. Mehr sagt diese Gruppe nicht.'],
      ['Wahrnehmung', 'saññā', 'Ein Etikett: „Angriff“. „Der schon wieder.“'],
      ['Willensregungen', 'saṅkhāra', 'Der Drang, zurückzuschießen. Alte Gewohnheiten, die von selbst anspringen.'],
      ['Bewusstsein', 'viññāṇa', 'Das bloße Wissen, dass all das gerade geschieht. Und wo ist jetzt „der Wütende“? Da ist ein Vorgang, der kam und wieder geht.']
    ] },
    { h: 'Die acht Winde der Welt', html: `<p>Gewinn und Verlust, Ansehen und Verachtung, Lob und Tadel, Glück und Schmerz: Diese acht Winde wehen in jedem Leben, auch in dem des Buddha. Der Unterschied liegt darin, ob sie uns umwerfen.</p><p>Ein Satz aus dem Dhammapada: „Wie ein fester Fels im Wind nicht wankt, so bewegen Lob und Tadel den Weisen nicht.“</p>` },
    { h: 'Das Floß', html: `<p>Ein Mann baut ein Floß und kommt damit über den Fluss. Soll er es von nun an auf dem Kopf tragen, aus Dankbarkeit? So ist es mit der Lehre, sagt der Buddha: Sie ist zum Übersetzen da, nicht zum Festhalten. Auch gute Ideen über Gelassenheit darf man wieder loslassen.</p>` },
    { frage: 'Was hast du vor zehn Jahren für unerträglich gehalten, das heute kaum noch wehtut?' }
  ],
  uebung: ['„Auch das“', 'Sag dir bei allem Schönen und allem Schweren heute einmal: „Auch das geht vorbei.“ Beim Schönen macht es den Blick wärmer, beim Schweren den Griff lockerer.'],
  quiz: [
    ['Welche drei Merkmale hat alles Bedingte?', ['Vergänglich, unbefriedigend, ohne festen Kern', 'Gut, schlecht und neutral', 'Körperlich, seelisch und göttlich', 'Geboren, geweiht und erlöst'], 'Anicca, dukkha, anattā.'],
    ['Was bedeutet „Nicht-Selbst“ (anattā)?', ['Wir sind ein Vorgang ohne festen, unabhängigen Kern', 'Wir existieren überhaupt nicht', 'Man soll sich selbst aufopfern', 'Die Seele gehört jemand anderem'], 'Es gibt dich, aber als Fluss.'],
    ['Wofür steht das Floß?', ['Für die Lehre, die man nutzt und nicht festklammert', 'Für den Körper nach dem Tod', 'Für die Gemeinschaft der Mönche', 'Für die Gier nach Besitz'], 'Selbst das Beste wird zur Last, wenn man es auf dem Kopf trägt.']
  ],
  quellen: ['SN 22.59, Lehrrede vom Nicht-Selbst', 'AN 8.6, die acht weltlichen Winde', 'Dhp 81, der Fels', 'MN 22, das Floß']
},
{
  id: 'verweilungen', art: 'verweilungen', titel: 'Ein weites Herz', pali: 'Mettā', deva: 'मेत्ता', farbe: '#4b3574', min: 10,
  lead: 'Weisheit ohne Herz wird kalt. Vier Haltungen machen das Herz so weit, dass auch schwierige Menschen darin Platz haben, mit dem nötigen Abstand.',
  teile: [
    { h: 'Die vier himmlischen Verweilungen', tool: 'reiter', items: [
      ['Güte', '<p><i>Mettā</i>, der Wunsch, dass es jemandem gut geht. Ohne Gegenleistung und ohne dass du ihn mögen musst.</p><p><b>Verwechslungsgefahr:</b> Anhänglichkeit, die etwas zurückhaben will.</p><p><b>Gegenteil:</b> Übelwollen.</p>'],
      ['Mitgefühl', '<p><i>Karuṇā</i>, das Herz, das den Schmerz anderer sieht und helfen will.</p><p><b>Verwechslungsgefahr:</b> Mitleid von oben herab oder selbst im Kummer versinken.</p><p><b>Gegenteil:</b> Grausamkeit.</p>'],
      ['Mitfreude', '<p><i>Muditā</i>, sich freuen, wenn es anderen gut geht. Auch wenn man selbst leer ausgeht.</p><p><b>Verwechslungsgefahr:</b> oberflächliches Mitjubeln.</p><p><b>Gegenteil:</b> Neid.</p>'],
      ['Gleichmut', '<p><i>Upekkhā</i>, ein ruhiges Herz, das weiß, was es ändern kann und was nicht. Jeder Mensch ist Erbe seiner eigenen Taten.</p><p><b>Verwechslungsgefahr:</b> Gleichgültigkeit.</p><p><b>Gegenteil:</b> Gier und Abwehr.</p>']
    ] },
    { h: 'Warum Güte für schwierige Menschen?', html: `<p>In erster Linie wegen dir. Das Herz, das hasst, ist deines. Mettā heißt auch nicht, jemandem Erfolg bei seinem schlechten Verhalten zu wünschen. Ein Mensch, der wirklich glücklich und frei wäre, hätte keinen Grund mehr, andere zu quälen. Genau das wünschst du ihm.</p><p>Im Mettā-Sutta steht das Bild einer Mutter, die ihr einziges Kind mit dem eigenen Leben schützt. So grenzenlos soll der gute Wille werden. Das ist das Ziel, nicht der Anfang.</p>` },
    { h: 'Die Reihenfolge zählt', html: '<p>Die Tradition beginnt dort, wo es leicht ist. Der schwierigste Mensch kommt zuletzt, und nur, wenn die Wärme schon da ist.</p>', tool: 'stationen', items: [
      ['Du selbst', 'Der Anfang', '„Möge ich in Sicherheit sein. Möge ich Frieden finden.“ Ungewohnt ist in Ordnung.'],
      ['Ein lieber Mensch', 'Wo es leicht fällt', 'Jemand, bei dem du lächeln musst. Ein Kind, eine Freundin, ein Haustier geht auch.'],
      ['Ein Neutraler', 'Die Kassiererin, der Busfahrer', 'Ein Mensch, der genauso hofft und sich sorgt wie du und an dem du sonst vorbeigehst.'],
      ['Ein Schwieriger', 'Erst jemand Leichtes', 'Fang mit einer kleinen Reibung an, nicht mit der tiefsten Wunde. Wird es zu viel, geh zurück zu dir selbst.'],
      ['Alle', 'Ohne Grenze', 'Zuletzt lässt man die Unterschiede ganz fallen: Mögen alle Wesen glücklich sein.']
    ], nach: '<p><a class="knopf" href="#/meditation/metta">Zur Mettā-Meditation</a></p>' },
    { frage: 'Was könnte der schwierigste Mensch in deinem Leben sich nachts um drei Uhr wünschen, wenn niemand zusieht?' }
  ],
  uebung: ['Drei stille Wünsche', 'Wünsche heute drei Menschen im Vorbeigehen still: „Möge es dir gut gehen.“ Sag es nicht laut. Achte nur darauf, was es mit dir macht.'],
  quiz: [
    ['Was ist Mettā?', ['Der Wunsch, dass es jemandem gut geht', 'Die Pflicht, jeden zu mögen', 'Romantische Liebe', 'Verzicht auf jede Kritik'], 'Mögen muss man niemanden. Wohlwollen ist trotzdem möglich.'],
    ['Womit verwechselt man Gleichmut leicht?', ['Mit Gleichgültigkeit', 'Mit Eifersucht', 'Mit Begeisterung', 'Mit Trauer'], 'Gleichmut ist warm und wach. Gleichgültigkeit schaut weg.'],
    ['Bei wem beginnt die Mettā-Übung klassisch?', ['Bei sich selbst', 'Beim größten Feind', 'Bei allen Wesen zugleich', 'Beim Lehrer'], 'Wärme, die schon da ist, lässt sich weitergeben.']
  ],
  quellen: ['Snp 1.8, das Mettā-Sutta', 'AN 5.57, Erbe der eigenen Taten', 'Visuddhimagga IX, Reihenfolge und „nahe Feinde“']
},
{
  id: 'kloster', art: 'kloster', titel: 'Ein Tag im Kloster', pali: 'Saṅgha', deva: 'सङ्घ', farbe: '#a8531f', min: 10,
  lead: 'Was lernen Mönche und Nonnen, was besitzen sie, wie vergeht ihr Tag? Und was davon passt in eine Wohnung mit Waschmaschine?',
  teile: [
    { h: 'Vierundzwanzig Stunden', html: '<p>Zieh die Sonne durch den Tag. Die Zeiten orientieren sich am Waldkloster Abhayagiri. In anderen Klöstern verschieben sie sich, der Rhythmus ist ähnlich.</p>', tool: 'tag' },
    { h: 'Was sie besitzen', html: `<p>Vier Dinge gelten als nötig: Robe, Almosenspeise, Unterkunft und Medizin. Dazu kommen wenige Gegenstände wie Schale, Nähzeug und Wasserfilter. Im Theravāda essen Ordinierte nach dem Mittag nichts Festes mehr, und in strengen Klöstern fassen sie kein Geld an.</p><p>Sie betteln auch nicht. Sie gehen schweigend, und wer möchte, gibt. So hängen Kloster und Dorf täglich voneinander ab: Die einen geben Essen, die anderen Lehre.</p>` },
    { h: 'Was sie wissen', tool: 'reiter', items: [
      ['Regeln', '<p>Im Theravāda leben voll ordinierte Mönche nach <b>227 Regeln</b>, für Nonnen sind es 311. An Neumond und Vollmond werden die Regeln rezitiert, das <i>Pātimokkha</i>. Vorher bekennt man einander Verstöße.</p>'],
      ['Texte', '<p>Novizen lernen Pali-Verse auswendig und rezitieren sie morgens und abends. Später studieren sie Lehrreden, Ordensregeln und die Analyse des Geistes. Manche legen dafür jahrelang Prüfungen ab.</p>'],
      ['Geist', '<p>Sie üben Atembetrachtung, Mettā und die vier Felder der Achtsamkeit, im Sitzen und im Gehen. Auch Fegen, Nähen und Abwaschen zählen als Übung.</p>'],
      ['Tod', '<p>Sie denken regelmäßig an den Tod, als Erinnerung daran, was wichtig ist. Viele sprechen täglich fünf Betrachtungen: Ich werde altern, krank werden, sterben, von allem Lieben getrennt werden, und ich bin Erbe meiner Taten.</p>']
    ] },
    { h: 'Das Jahr', html: `<p>Während der Regenzeit bleiben die Ordinierten drei Monate an einem Ort. Diese Zeit, <i>Vassa</i>, dient der vertieften Übung. An ihrem Ende bitten sie einander ausdrücklich um Hinweise auf eigene Fehler. Auch im Kloster gibt es nämlich schwierige Menschen.</p><p>In anderen Traditionen sieht es anders aus: Im <b>Zen</b> prägen langes Sitzen und gemeinsame Arbeit den Tag. In <b>tibetischen</b> Klöstern debattieren die Mönche täglich im Hof, mit lautem Händeklatschen.</p>` },
    { h: 'Dein Kloster zu Hause', html: `<p>Du musst keine Robe tragen, um den Rhythmus zu übernehmen:</p><ul><li><b>Morgens</b>, vor dem Handy: fünf Minuten sitzen und eine Absicht für den Tag fassen</li><li><b>Mittags</b>: die ersten drei Bissen schweigend essen</li><li><b>Zwischendurch</b>: eine Hausarbeit nur als diese Hausarbeit tun</li><li><b>Abends</b>: kurz zurückschauen, ohne Urteil</li><li><b>Einmal im Monat</b>: ein stiller halber Tag ohne Bildschirm</li></ul>` },
    { frage: 'Welche dieser Gewohnheiten würdest du wirklich eine Woche lang durchhalten?' }
  ],
  uebung: ['Ein Klostermorgen', 'Steh einmal diese Woche 30 Minuten früher auf. Kein Licht außer einer Lampe, kein Handy. Sitzen, Tee trinken, aus dem Fenster schauen.'],
  quiz: [
    ['Was bedeutet der Almosengang?', ['Mönche gehen schweigend, und wer will, gibt Essen', 'Mönche kaufen im Dorf für alle ein', 'Mönche bitten laut um Geld', 'Das Dorf zahlt eine Steuer ans Kloster'], 'Geben und Empfangen verbinden Kloster und Dorf jeden Tag.'],
    ['Wie viele Regeln hat ein Theravāda-Mönch?', ['227', '10', '108', '613'], 'Zehn Regeln haben Novizen. 108 ist die Zahl der Perlen an der Mālā.'],
    ['Was geschieht in der Regenzeit (Vassa)?', ['Drei Monate vertiefte Übung an einem Ort', 'Eine lange Pilgerreise', 'Alle kehren zu ihren Familien zurück', 'Das Kloster wird für Gäste geschlossen'], 'Ursprünglich auch, um beim Wandern keine junge Saat zu zertreten.']
  ],
  quellen: ['Tagesplan des Klosters Abhayagiri, abhayagiri.org', 'AN 5.57, fünf Betrachtungen', 'MN 2, die vier Erfordernisse']
},
{
  id: 'schriften', art: 'schriften', titel: 'Die Schriften: drei Körbe', zusatz: 'Der Pali-Kanon', pali: 'Tipiṭaka', deva: 'तिपिटक', farbe: '#8a4f2a', min: 10,
  lead: 'Der Buddha hat kein einziges Wort aufgeschrieben. Trotzdem füllen seine Lehrreden heute ganze Regale. Wie ging das, und wo fängt man an zu lesen?',
  teile: [
    { h: 'Vom Ohr zum Palmblatt', tool: 'stationen', items: [
      ['Gehört', 'Zu Lebzeiten des Buddha', 'Viele Lehrreden beginnen mit <b>„Evaṁ me sutaṁ“</b>: So habe ich gehört. Gemeint ist nach der Überlieferung Ānanda, der Vetter und Begleiter des Buddha. Er war berühmt für sein Gedächtnis.'],
      ['Gemeinsam rezitiert', 'Kurz nach dem Tod des Buddha', 'In Rājagaha sollen sich fünfhundert Mönche getroffen haben. Upāli trug die Regeln vor, Ānanda die Lehrreden. Alle sprachen sie gemeinsam nach. Das Wort dafür, <b>saṅgīti</b>, heißt „zusammen singen“.'],
      ['Auswendig bewahrt', 'Mehrere Jahrhunderte', 'Gruppen von Mönchen teilten sich die Texte auf und rezitierten sie im Chor. Wer sich irrte, fiel auf. Die vielen Wiederholungen in den Texten sind Gedächtnisstützen.'],
      ['Aufgeschrieben', '1. Jahrhundert vor Christus, Sri Lanka', 'In einer Zeit von Krieg und Hunger fürchteten die Mönche, die letzten Kenner könnten sterben. Sie ritzten die Texte in Palmblätter. Als Ort gilt das Felsenkloster Aluvihāra.'],
      ['Für alle', 'Heute', 'Der Pali-Kanon ist ins Deutsche übersetzt und frei im Netz zu lesen, zum Beispiel bei SuttaCentral.']
    ] },
    { h: 'Drei Körbe', tool: 'karten', hint: 'Tipiṭaka heißt „Dreikorb“. Dreh jeden Korb um.', items: [
      ['Vinaya', 'Der Korb der Ordnung', 'Die Regeln für Mönche und Nonnen, oft mit der Geschichte, warum es sie gibt.'],
      ['Sutta', 'Der Korb der Lehrreden', 'Gespräche, Gleichnisse und Verse des Buddha und seiner Schüler. Hier spielt dieser Kurs.'],
      ['Abhidhamma', 'Der Korb der Analyse', 'Eine genaue Landkarte des Geistes, in Listen geordnet. Jünger als die Lehrreden.']
    ] },
    { h: 'Fünf Sammlungen von Lehrreden', html: '<p>Der zweite Korb ist in fünf Nikāyas geteilt. Jede hat ihren eigenen Ton.</p>', tool: 'reiter', items: [
      ['Lang', '<p><b>Dīgha Nikāya (DN), 34 Texte.</b> Große Erzählungen, darunter die letzten Tage des Buddha (DN 16) und der Rat an den jungen Hausvater Sigāla (DN 31).</p>'],
      ['Mittel', '<p><b>Majjhima Nikāya (MN), 152 Texte.</b> Das Herzstück. Ausführliche Gespräche mit Königen, Zweiflern und einem Massenmörder (MN 86).</p>'],
      ['Verbunden', '<p><b>Saṁyutta Nikāya (SN).</b> Tausende kurze Texte, nach Themen gebündelt. Hier steht die erste Lehrrede (SN 56.11) und das Gleichnis der zwei Pfeile (SN 36.6).</p>'],
      ['Gezählt', '<p><b>Aṅguttara Nikāya (AN).</b> Nach Zahlen sortiert, von eins bis elf. Ideal für den Alltag, etwa die fünf Wege aus dem Groll (AN 5.161).</p>'],
      ['Klein', '<p><b>Khuddaka Nikāya (KN).</b> „Klein“ sind nur die einzelnen Texte. Hier wohnen das Dhammapada, das Suttanipāta, die Verse der Mönche und Nonnen und die Jātakas, Geschichten früherer Leben.</p>']
    ] },
    { h: 'So liest du eine Lehrrede', html: '<ul><li><b>Lies laut.</b> Die Texte sind fürs Ohr gemacht.</li><li><b>Überspring Wiederholungen nicht.</b> Lass sie wie einen Refrain wirken.</li><li><b>Frag nach dem Gegenüber.</b> Der Buddha spricht mit Bauern anders als mit Gelehrten.</li><li><b>Nimm einen Satz mit.</b> Einer genügt für eine Woche.</li></ul><p>Zum Anfangen eignen sich das <b>Dhammapada</b> und die <b>Lehrrede von der Güte</b>. Beide findest du in diesem Kurs, die zweite zum Mitsprechen unter <a href="#/chanten">Chanten</a>.</p>' },
    { h: 'Hat der Buddha das wirklich gesagt?', html: '<p>Wort für Wort weiß das niemand. Die Texte wurden über Jahrhunderte weitergegeben, und einiges kam später dazu. Ein starkes Zeichen gibt es trotzdem: In China sind Übersetzungen aus anderen alten Schulen erhalten, und im Kern sagen sie dasselbe.</p><p>Der Buddha selbst gab den Kālāmern einen Maßstab: Verlasst euch nicht auf Hörensagen, auf Überlieferung oder auf heilige Schriften allein. Prüft, was heilsam ist und was schadet. (AN 3.65)</p>' },
    { frage: 'Welcher Satz aus diesem Kurs ist dir bis heute im Ohr geblieben?' }
  ],
  uebung: ['Ein Vers zum Auswendiglernen', 'Mach es wie die Mönche: Such dir einen einzigen Vers aus, etwa „Hass endet nicht durch Hass“. Sprich ihn heute dreimal laut, morgens, mittags und abends. Morgen kannst du ihn.'],
  quiz: [
    ['Was bedeutet Tipiṭaka?', ['Dreikorb', 'Dreifache Zuflucht', 'Drittes Auge', 'Drei Könige'], 'Vinaya, Sutta und Abhidhamma sind die drei Körbe.'],
    ['Wie wurden die Lehrreden in den ersten Jahrhunderten bewahrt?', ['Durch gemeinsames Rezitieren', 'In Tontafeln', 'In geheimen Büchern des Königs', 'Gar nicht, sie wurden später erfunden'], 'Erst im 1. Jahrhundert vor Christus schrieb man sie auf Sri Lanka auf.'],
    ['Mit welchen Worten beginnen viele Lehrreden?', ['So habe ich gehört', 'Am Anfang war das Wort', 'Es war einmal', 'Höret und gehorcht'], '„Evaṁ me sutaṁ“ macht klar: Hier gibt jemand weiter, was er selbst gehört hat.'],
    ['Was steht im Aṅguttara Nikāya?', ['Lehrreden, nach Zahlen sortiert', 'Die Mönchsregeln', 'Nur Gedichte', 'Die Lebensgeschichte von Ashoka'], 'Von den Einern bis zu den Elfern. So kann man sie sich gut merken.']
  ],
  quellen: ['AN 3.65, die Rede an die Kālāmer', 'Vinaya, Cūḷavagga 11, das erste Konzil', 'suttacentral.net, der Kanon mit deutschen Übersetzungen']
},
{
  id: 'lehrreden', art: 'lehrreden', titel: 'Sieben berühmte Lehrreden', zusatz: 'Ein Gang durch die Bibliothek', pali: 'Sutta', deva: 'सुत्त', farbe: '#2f7a68', min: 12,
  lead: 'Sieben Texte, die man in buddhistischen Ländern von klein auf kennt. Wisch dich durch und such dir deinen Liebling.',
  teile: [
    { h: 'Der rote Faden', html: '<p>„Sutta“ heißt so viel wie „Faden“ oder „gut Gesagtes“. Jede Lehrrede zieht einen Faden durch dasselbe Gewebe: Was macht Leiden, und was macht frei?</p><p>Auf den nächsten Seiten stehen sieben davon, immer mit dem Kern und einem Gedanken für deinen Alltag.</p>' },
    { h: 'Das Rad der Lehre', html: '<p class="klein">Dhammacakkappavattana Sutta, SN 56.11</p><p>Die erste Lehrrede. Im Wildpark bei Benares erklärt der Buddha fünf alten Gefährten den mittleren Weg, die Vier Wahrheiten und den Achtfachen Pfad. Einer von ihnen, Koṇḍañña, versteht sofort.</p><p><b>Für dich:</b> Die zwei Hirsche neben dem Rad, die du auf vielen Tempeldächern siehst, erinnern an diesen Nachmittag.</p>' },
    { h: 'Das Feuer', html: '<p class="klein">Ādittapariyāya Sutta, SN 35.28</p><p>„Alles brennt.“ Das Auge brennt, das Ohr brennt, der Geist brennt: vom Feuer der Gier, des Hasses und der Verblendung. Der Buddha spricht zu tausend früheren Feuerpriestern, die jahrelang Flammen verehrt hatten.</p><p><b>Für dich:</b> Wenn dich eine Nachricht heiß macht, frag: Was brennt hier gerade, und wer legt Holz nach?</p>' },
    { h: 'Nicht-Selbst', html: '<p class="klein">Anattalakkhaṇa Sutta, SN 22.59</p><p>Die zweite Lehrrede. Körper, Gefühl, Wahrnehmung, Willensregungen, Bewusstsein: Könntest du ihnen befehlen, „sei so und nicht anders“? Nein. Dann nimm sie nicht als „das bin ich, das gehört mir“.</p><p><b>Für dich:</b> Statt „Ich bin wütend“ versuch „Da ist Wut“.</p>' },
    { h: 'Die Grundlagen der Achtsamkeit', html: '<p class="klein">Satipaṭṭhāna Sutta, MN 10</p><p>Die Gebrauchsanweisung zur Meditation. Achtsam sein für Körper, Gefühle, Geist und die Muster des Erlebens. Fast alles, was heute Achtsamkeit heißt, geht auf diesen Text zurück.</p><p><b>Für dich:</b> Unter <a href="#/meditation/atem">Den Atem begleiten</a> übst du genau den Anfang dieser Lehrrede.</p>' },
    { h: 'Das Gleichnis von der Säge', html: '<p class="klein">Kakacūpama Sutta, MN 21</p><p>Selbst wenn Räuber euch mit einer Säge zerteilten, sagt der Buddha: Wer dabei Hass aufkommen lässt, folgt nicht meiner Lehre. Ein absichtlich maßloses Bild. Gemessen daran wirkt eine unverschämte Bemerkung klein.</p><p><b>Für dich:</b> Das heißt nicht, dass du dir alles gefallen lässt. Es heißt, dass der Hass dir nicht hilft.</p>' },
    { h: 'Der Rat an den Hausvater', html: '<p class="klein">Sigālovāda Sutta, DN 31</p><p>Ein junger Mann verneigt sich jeden Morgen in sechs Richtungen, weil sein Vater es so wollte. Der Buddha gibt dem Brauch Sinn: Die Richtungen sind Eltern, Lehrer, Partner, Freunde, Mitarbeitende und geistliche Lehrer. Verneigen heißt, gut mit ihnen umzugehen.</p><p><b>Für dich:</b> Welche Richtung braucht gerade deine Aufmerksamkeit?</p>' },
    { h: 'Die letzten Tage', html: '<p class="klein">Mahāparinibbāna Sutta, DN 16</p><p>Der längste Text des Kanons erzählt die letzte Wanderung des Buddha. Er wird krank, tröstet den weinenden Ānanda und beantwortet noch im Sterben Fragen. Seine letzten Worte: „Alles Gestaltete vergeht. Bemüht euch unablässig.“</p><p><b>Für dich:</b> Seid euch selbst eine Insel, sagt er dort auch, seid euch selbst eine Zuflucht.</p>' },
    { frage: 'Welche dieser sieben Lehrreden spricht gerade am meisten zu dir, und warum?' }
  ],
  uebung: ['Deine Lehrrede der Woche', 'Such dir eine der sieben aus und lies sie in voller Länge, zum Beispiel auf suttacentral.net. Lies langsam, am besten laut. Unterstreiche genau einen Satz.'],
  quiz: [
    ['Worum geht es in der Feuerpredigt?', ['Gier, Hass und Verblendung als Brände', 'Wie man ein Opferfeuer entzündet', 'Das Ende der Welt', 'Eine Strafe für Diebe'], 'Der Buddha nahm das Bild, das seine Zuhörer am besten kannten.'],
    ['Welche Lehrrede ist die Grundlage der Achtsamkeitsmeditation?', ['Satipaṭṭhāna Sutta', 'Sigālovāda Sutta', 'Kakacūpama Sutta', 'Maṅgala Sutta'], 'MN 10 beschreibt Achtsamkeit für Körper, Gefühle, Geist und die Muster des Erlebens.'],
    ['Wofür stehen die sechs Richtungen im Rat an Sigāla?', ['Für die Menschen im eigenen Leben', 'Für sechs Himmel', 'Für sechs Pilgerorte', 'Für sechs Götter'], 'Aus einem leeren Ritual wird eine Übung in guten Beziehungen.']
  ],
  quellen: ['SN 56.11, SN 35.28, SN 22.59', 'MN 10, MN 21', 'DN 16, DN 31']
}
];

window.PFAD = [
  ['Rechte Ansicht', 'Sammā diṭṭhi', 'Weisheit', 'Die Vier Wahrheiten im eigenen Leben erkennen.', 'Was ist hier Tatsache und was meine Geschichte dazu?'],
  ['Rechte Absicht', 'Sammā saṅkappa', 'Weisheit', 'Loslassen, Wohlwollen und Nichtschaden als Richtung wählen.', 'Will ich gerade lösen oder gewinnen?'],
  ['Rechte Rede', 'Sammā vācā', 'Ethik', 'Wahr, verbindend, freundlich und sinnvoll sprechen.', 'Würde ich das auch sagen, wenn ich ausgeschlafen wäre?'],
  ['Rechtes Handeln', 'Sammā kammanta', 'Ethik', 'Nicht töten, nicht stehlen, niemanden sexuell verletzen.', 'Wem schadet, was ich vorhabe?'],
  ['Rechter Lebenserwerb', 'Sammā ājīva', 'Ethik', 'So leben und arbeiten, dass andere nicht den Preis zahlen.', 'Lässt mich meine Arbeit abends in den Spiegel schauen?'],
  ['Rechtes Bemühen', 'Sammā vāyāma', 'Sammlung', 'Heilsames pflegen, Unheilsames nicht nähren.', 'Lege ich gerade Holz nach?'],
  ['Rechte Achtsamkeit', 'Sammā sati', 'Sammlung', 'Körper, Gefühl, Geist und Geistesobjekte klar wahrnehmen.', 'Was spüre ich in diesem Moment im Körper?'],
  ['Rechte Sammlung', 'Sammā samādhi', 'Sammlung', 'Den Geist auf einer Sache ruhen lassen, bis er still wird.', 'Kann ich einen einzigen Atemzug ganz mitgehen?']
];

window.TAG = [
  [3, 'Aufstehen', 'Noch vor der Dämmerung. Jeder meditiert, rezitiert oder liest für sich.', 'Zehn Minuten nur für dich, bevor die Welt etwas will.'],
  [5, 'Morgenrezitation', 'Alle kommen in der Halle zusammen, rezitieren auf Pali und sitzen eine Stunde gemeinsam still.', 'Ein Satz als Absicht für den Tag, laut gesprochen.'],
  [6.5, 'Fegen und Putzen', 'Wege kehren, Räume säubern. Schweigend und aufmerksam.', 'Eine Hausarbeit ohne Podcast.'],
  [7, 'Kleines Frühstück und Arbeit', 'Etwas Haferbrei, dann Arbeit für das Kloster: bauen, kochen, Büro, Waldpflege. In Asien gehen die Mönche um diese Zeit mit der Schale durchs Dorf.', 'Einen Gang im Leben bewusst langsamer gehen.'],
  [10.75, 'Die Hauptmahlzeit', 'Ein Segen für die Spender, dann essen alle schweigend. Nach dem Mittag gibt es nichts Festes mehr.', 'Die ersten drei Bissen schweigend und ganz schmecken.'],
  [12, 'Stille Zeit', 'Gehmeditation, Studium, Sitzen in der eigenen Hütte im Wald.', 'Ein kurzer Spaziergang ohne Ziel und ohne Handy.'],
  [17.5, 'Tee und Gespräch', 'Die Gemeinschaft trinkt Tee. Erfahrene Mönche beantworten Fragen von Gästen.', 'Ein Gespräch, in dem du mehr zuhörst als redest.'],
  [19, 'Abendrezitation', 'Noch einmal Rezitation und gemeinsame Meditation. An manchen Abenden folgt ein Lehrvortrag.', 'Fünf Minuten sitzen, dann den Tag ohne Urteil anschauen.'],
  [21, 'Nachtruhe', 'Viele üben noch allein weiter. Am wöchentlichen Übungstag sitzen und gehen manche die ganze Nacht.', 'Der letzte Blick des Tages gilt nicht dem Bildschirm.']
];

window.KARTEN = [
  ['Der Geist geht allen Dingen voran.', 'Dhammapada 1', 'Wie du etwas siehst, prägt, was du daraus machst. Deshalb setzt die Übung beim Geist an und nicht beim Umbau der anderen.', 'weisheit'],
  ['Niemals kommt Hass durch Hass zur Ruhe. Durch Nicht-Hass kommt er zur Ruhe. Das ist ein ewiges Gesetz.', 'Dhammapada 5', 'Jede Vergeltung ist neues Holz. Nicht-Hass heißt noch nicht Zuneigung. Es reicht, das Feuer nicht weiter zu füttern.', 'verweilungen'],
  ['Viele bedenken nicht, dass wir hier einmal vergehen. Wer es bedenkt, dessen Streit kommt zur Ruhe.', 'Dhammapada 6', 'Stell dir vor, einer von euch beiden hätte noch ein Jahr. Was von diesem Streit bliebe wichtig?', 'vergaenglich'],
  ['Schau nicht auf die Fehler der anderen, nicht auf das, was sie tun oder lassen. Schau auf das, was du selbst tust und lässt.', 'Dhammapada 50', 'Kein Redeverbot, sondern eine Blickrichtung. Dein eigenes Tun ist das Feld, auf dem du etwas ändern kannst.', 'ethik'],
  ['Wie ein fester Fels im Wind nicht wankt, so bewegen Lob und Tadel den Weisen nicht.', 'Dhammapada 81', 'Der Fels spürt den Wind durchaus. Er muss nur nicht mitfliegen.', 'gelassen'],
  ['Mag einer tausendmal tausend Männer in der Schlacht besiegen: Der größte Sieger ist, wer sich selbst besiegt.', 'Dhammapada 103', 'Die Nachricht, die du nicht abgeschickt hast, war vielleicht der größte Sieg der Woche.', 'sammlung'],
  ['Man selbst ist sein eigener Schutz. Wer sonst könnte es sein?', 'Dhammapada 160', 'Andere können begleiten und helfen. Den Schritt macht keiner für dich.', 'weg'],
  ['Sieg gebiert Hass, denn der Besiegte schläft schlecht. Ruhig lebt, wer Sieg und Niederlage hinter sich lässt.', 'Dhammapada 201', 'Recht behalten und Frieden haben sind zwei verschiedene Ziele. Manchmal musst du wählen.', 'aufhoeren'],
  ['Wer aufsteigenden Zorn zügelt wie einen schlingernden Wagen, den nenne ich einen Wagenlenker. Die anderen halten nur die Zügel.', 'Dhammapada 222', 'Der Zorn darf losfahren. Die Frage ist, wer lenkt.', 'ursache'],
  ['Besiege Zorn durch Nicht-Zorn, Böses durch Gutes, Geiz durch Geben, die Lüge durch Wahrheit.', 'Dhammapada 223', 'Du wählst die Waffe. Du musst nicht die nehmen, die der andere mitgebracht hat.', 'ethik'],
  ['Es gab keinen, es wird keinen geben und es gibt keinen Menschen, der nur getadelt oder nur gelobt wird.', 'Dhammapada 228', 'Selbst der Buddha wurde beschimpft. Dass dich jemand nicht mag, sagt noch nichts über deinen Wert.', 'ueberblick'],
  ['Leicht sieht man die Fehler anderer, schwer die eigenen.', 'Dhammapada 252', 'Wenn dich etwas an jemandem besonders aufregt, schau kurz nach innen. Manchmal wohnt dort ein Verwandter davon.', 'dukkha'],
  ['Ihr selbst müsst euch bemühen. Die Erwachten zeigen nur den Weg.', 'Dhammapada 276', 'Auch dieser Kurs ist nur ein Wegweiser. Gehen passiert woanders, zum Beispiel heute im Treppenhaus.', 'kloster'],
  ['Was dem Entstehen unterworfen ist, ist auch dem Vergehen unterworfen.', 'Koṇḍañña, der erste Schüler, SN 56.11', 'Mit dieser Einsicht begriff der erste Zuhörer die Lehre. Sie gilt für Häuser, für Gefühle und für Konflikte.', 'vergaenglich'],
  ['Mögen alle Wesen glücklich und in Sicherheit sein.', 'Mettā-Sutta, Snp 1.8', 'Alle heißt alle. Fang dort an, wo es leicht ist.', 'verweilungen'],
  ['Der ungeübte Mensch wird von zwei Pfeilen getroffen, der geübte nur von einem.', 'nach SN 36.6', 'Der erste Pfeil gehört zum Leben. Den zweiten kannst du im Köcher lassen.', 'dukkha']
];

window.WEGE = [
  ['Güte', 'mettā', 'Wünsch diesem Menschen still, dass er frei wird von dem, was ihn hart macht.', 'Passt, wenn du schon etwas ruhiger bist.'],
  ['Mitgefühl', 'karuṇā', 'Sieh, dass auch er leidet, vielleicht an sich selbst am meisten.', 'Passt, wenn du seine Not erkennen kannst, ohne sie lösen zu müssen.'],
  ['Gleichmut', 'upekkhā', 'Sag dir: Ich habe getan, was an mir liegt. Der Rest ist nicht meiner.', 'Passt, wenn du nichts mehr ändern kannst.'],
  ['Nicht beachten', 'asati-amanasikāra', 'Gib ihm heute keine weitere Aufmerksamkeit. Stumm schalten, anderen Weg gehen, Thema wechseln.', 'Passt, wenn jeder Kontakt nur neues Holz ist.'],
  ['Seine Taten, seine Folgen', 'kammassakatā', 'Erinnere dich: Er ist Erbe seiner Taten, ich bin Erbe meiner.', 'Passt, wenn du auf Gerechtigkeit wartest, die nicht kommt.']
];

window.SZENEN = [
  { titel: 'Der Zettel am Auto', bild: 'weisheit', text: 'An deiner Scheibe klemmt ein Zettel deines Nachbarn: „Noch einmal so geparkt und ich rufe den Abschleppdienst!!!“ Du standest zehn Minuten halb auf der Grenze.', wahl: [
    ['Zettel zurückhängen, mit passender Antwort', 'Der zweite Pfeil fliegt. Kurz fühlt es sich gut an, dann wartest du auf seinen nächsten Zettel. Das Feuer hat neues Holz.', 0],
    ['Nichts sagen und eine Woche lang wütend sein', 'Nach außen ruhig, innen brennt es weiter. Schweigen allein ist noch kein Gleichmut. Der Ärger braucht Aufmerksamkeit, etwa mit der Übung „Erste Hilfe bei Ärger“.', 1],
    ['Am nächsten Tag klingeln: „Stimmt, das war knapp. Ich achte drauf. Sprechen Sie mich gern direkt an.“', 'Rechte Rede: wahr, zur rechten Zeit, hilfreich. Du nimmst deinen Teil, lässt den Ton bei ihm und setzt nebenbei eine Grenze. Wie er reagiert, liegt nicht bei dir.', 2] ] },
  { titel: 'Die Nachricht um 22:47 Uhr', bild: 'dukkha', text: 'Dein Ex-Partner oder deine Ex-Partnerin schreibt spät am Abend: „Typisch. Auf dich war ja noch nie Verlass.“ Es ging um einen Termin, der sich verschoben hat.', wahl: [
    ['Sofort antworten und die Liste der letzten zehn Jahre aufzählen', 'Du nimmst den Teller an, und jetzt essen beide. Um Mitternacht ist niemand ruhiger und der Termin immer noch offen.', 0],
    ['Handy weglegen. Morgen schreiben: „Der Termin ist jetzt Donnerstag, 16 Uhr. Passt das?“', 'Du beantwortest die Sache und lässt den Vorwurf stehen. So wie der Buddha beim Gastmahl: nicht angenommen. Die Nacht gehört dir.', 2],
    ['Dich entschuldigen, damit endlich Ruhe ist', 'Verständlich, aber Frieden durch Selbstaufgabe hält selten. Mitgefühl schließt dich selbst ein. Eine Entschuldigung ist gut, wenn du wirklich etwas bereust.', 1] ] },
  { titel: 'Der Anruf, der dich leer macht', bild: 'ethik', text: 'Eine Bekannte ruft zum dritten Mal diese Woche an. Es geht eine Stunde lang um ihre Sorgen. Fragst du etwas, redet sie weiter. Danach bist du erschöpft und gereizt.', wahl: [
    ['Wieder zuhören und hinterher bei anderen über sie klagen', 'Gut gemeint, aber der Groll sucht sich einen Ausgang. Das ist die „trennende Rede“, von der der Pfad abrät.', 1],
    ['Nie wieder rangehen, ohne etwas zu sagen', 'Abstand kann richtig sein, „nicht beachten“ gehört zu den fünf Wegen. Ein ehrlicher Satz vorher lässt dich aber leichter schlafen.', 1],
    ['„Ich mag dich und habe heute zwanzig Minuten. Danach muss ich Schluss machen.“', 'Güte mit Grenze. Du gibst, was du freiwillig geben kannst, und nicht mehr. Was sie damit macht, ist ihre Sache.', 2] ] },
  { titel: 'Zufällig im Supermarkt', bild: 'kloster', text: 'Am Kühlregal steht plötzlich der Mensch, mit dem du seit Jahren im Streit liegst. Er hat dich noch nicht gesehen. Dein Herz schlägt bis zum Hals.', wahl: [
    ['Füße spüren, ausatmen, kurz nicken und weitergehen', 'Körper, Atem, ein freundliches Minimum. Mehr muss eine Begegnung nicht sein. Du hast die Lücke zwischen Gefühl und Reaktion genutzt.', 2],
    ['Umdrehen und den Einkauf später machen', 'Manchmal die beste Wahl, zum Beispiel an einem dünnhäutigen Tag. Achte nur darauf, dass die Meidung nicht jedes Jahr mehr Platz in deinem Leben bekommt.', 1],
    ['Hingehen und endlich alles loswerden', 'Die Worte mögen wahr sein. Zur rechten Zeit und am rechten Ort sind sie hier nicht. Von den fünf Prüfsteinen fehlen mindestens zwei.', 0] ] }
];

window.PLAN = [
  ['Beobachten', 'Zähl heute nur, wie oft du an den schwierigen Menschen denkst. Ändere nichts.', '#/meditation/atem', 'Den Atem begleiten'],
  ['Zwei Pfeile trennen', 'Schreib eine Situation auf: links die Tatsachen, rechts deine Deutung.', '#/gelassenheit/fall', 'Situation durcharbeiten'],
  ['Den Körper fragen', 'Wenn der Ärger kommt, such ihn im Körper statt in der Geschichte.', '#/meditation/koerper', 'Reise durch den Körper'],
  ['Das „Muss“ lockern', 'Mach aus „Er muss sich entschuldigen“ einmal „Ich wünsche mir, dass …“. Spüre den Unterschied.', '#/meditation/loslassen', 'Blätter auf dem Fluss'],
  ['Genau wie ich', 'Finde drei Dinge, die dieser Mensch mit dir gemeinsam hat.', '#/meditation/schwierig', 'Dem schwierigen Menschen begegnen'],
  ['Eine Grenze setzen', 'Formuliere einen Satz, der klar ist und niemanden herabsetzt. Prüf ihn mit den fünf Prüfsteinen.', '#/gelassenheit/nachricht', 'Nachricht prüfen'],
  ['Ablegen', 'Schreib auf einen Zettel, was du nicht mehr tragen willst. Zerreiß ihn oder verbrenn ihn sicher.', '#/meditation/abend', 'Den Tag ablegen']
];
