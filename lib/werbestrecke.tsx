import type { LandingFallstudie } from '@/components/sections/LandingFallstudien'

/**
 * Texte der Werbestrecke, je Zielgruppe eine Opt-in-Seite und eine Danke-Seite.
 *
 * Fabian schaltet Anzeigen für drei Zielgruppen. Die ältere, allgemeine
 * Strecke /kostenloses-video → /danke bleibt daneben unverändert bestehen. Aufbau und Gestaltung der
 * Seiten sind gleich (components/werbestrecke), nur die Texte unterscheiden
 * sich. Sie stehen alle hier, damit man die drei Fassungen nebeneinander
 * vergleichen kann.
 *
 * Quelle: „FS Performance Lab – Landingpage-Texte nach Zielgruppe“ (Dez. 2026).
 * Offene Punkte daraus, die Fabian noch bestätigen muss: Roberts Beruf
 * (Finanzberater laut VSL, früher Projektleiter), Gregorys Titel, der Name
 * „Abnehmanalyse“, die Videolänge und die Nennung des KIT.
 */

export type Werbestrecke = {
  /** Pfad der Opt-in-Seite, z. B. /abnehm-guide-it */
  optInPfad: string
  /** Pfad der Video-Seite (früher „Danke-Seite“), auf die das Formular führt */
  dankePfad: string
  /** Steht in Fabians E-Mail zur Anfrage, damit er die Zielgruppe sieht */
  quelle: string
  /**
   * Überschrift beider Seiten = Titel des Videos, als durchgehender Satz.
   * `gold` wird hervorgehoben, `vor` und `nach` stehen davor und dahinter.
   */
  h1: { vor: string; gold: string; nach: string }
  /** Video für /danke. null, solange es noch nicht geschnitten ist. */
  video: string | null
  optIn: {
    seitentitel: string
    beschreibung: string
    subline: string
    videoLabel: string
    knopf: string
    imVideo: string[]
    autorenzeile: string
  }
  danke: {
    seitentitel: string
    beschreibung: string
    intro: string
    ctaText: string
    fallstudienTitel: string
    fallstudien: LandingFallstudie[]
    bausteine: React.ReactNode[]
    fragen: { frage: string; antwort: string }[]
  }
}

/* ── Gemeinsame Bausteine ─────────────────────────────────────────────── */

const KNOPF = 'Abnehm-Guide jetzt kostenlos ansehen'
const VIDEO_LABEL = 'Kostenloser Abnehm-Guide · ca. 15 Min.'
const INTRO_VORNE = 'Nimm dir jetzt 15 Minuten Zeit. Am Ende zeige ich dir, wie du herausfindest, welche Hebel bei dir'
const ARZT_PUNKT = 'warum „beim Arzt ist alles okay“ nicht heißt, dass du dich fit fühlst'

/**
 * Personen der Fallstudien. Zahlen wie auf der Startseite, Ausnahme Richard:
 * hier auf 14 kg gerundet (Startseite 13,5 kg), so in Fabians Text.
 * Rollen folgen den Videos: Gregory als Senior Wealth Manager, Robert als
 * Finanzberater.
 */
const gregory = (vorher: string, heute = '30 kg weniger in 9 Monaten und wieder Freude an Bewegung.'): LandingFallstudie => ({
  name: 'Gregory',
  ergebnis: '−30 kg',
  rolle: 'Senior Wealth Manager, 60-Stunden-Woche',
  portrait: '/images/Gregory-Portrait.jpg',
  // Original ist quadratisch; die breite Fassung ist seitlich mit dem
  // Studiohintergrund verlängert, damit im 16:9-Rahmen der ganze Kopf Platz hat.
  bild: '/images/Gregory-Bild-breit.jpg',
  vorher,
  heute,
})

const richard: LandingFallstudie = {
  name: 'Richard',
  alter: 36,
  ergebnis: '−14 kg',
  rolle: 'Gründer, zwei Kinder',
  portrait: '/images/Richard-Portrait.jpg',
  link: 'https://www.linkedin.com/in/richard-mueller/',
  video: '/videos/Richard_Testimonial_kurz.mp4',
  vorher: 'Ab 20 Uhr keine Energie mehr, Familienzeit fiel aus.',
  heute: 'Energie von früh bis abends, 14 kg weniger in 10 Wochen, die ganze Familie isst mittlerweile gesünder.',
}

const robert = (heute = '16 kg weniger in 6 Monaten, mehr Fokus und wieder voll leistungsfähig im Job.'): LandingFallstudie => ({
  name: 'Robert',
  alter: 42,
  ergebnis: '−16 kg',
  rolle: 'Finanzberater',
  portrait: '/images/Robert-Portrait.jpg',
  link: 'https://www.linkedin.com/in/robert-raschkov-045889230/',
  video: '/videos/Robert_Testimonial_final.mp4',
  vorher: 'Viel unterwegs, müde und unkonzentriert.',
  heute,
})

const KOSTET: Werbestrecke['danke']['fragen'][number] = {
  frage: 'Kostet das etwas?',
  antwort: 'Nein. Die Abnehmanalyse ist kostenlos und unverbindlich.',
}

const ARZT: Werbestrecke['danke']['fragen'][number] = {
  frage: 'Bist du Arzt?',
  antwort: 'Nein. Ich bin Chemiker. Die Blutanalysen macht ein externes Labor, und ich stelle keine Diagnosen.',
}

const HEBEL = <>Du gehst mit <strong>den ein, zwei Hebeln</strong> raus, mit denen du sofort anfangen kannst. Auch ohne Zusammenarbeit.</>

/* ── ITler ────────────────────────────────────────────────────────────── */

const it: Werbestrecke = {
  optInPfad: '/abnehm-guide-it',
  dankePfad: '/abnehm-guide-it/video',
  quelle: 'Video-Landingpage ITler (Werbeanzeige)',
  h1: { vor: 'Wie ITler', gold: 'hartnäckiges Bauchfett', nach: 'neben Job und Familie loswerden' },
  video: null,
  optIn: {
    seitentitel: 'Kostenloser Abnehm-Guide für ITler: Bauchfett loswerden – FS Performance Lab',
    beschreibung:
      'Wie ITler hartnäckiges Bauchfett neben Job und Familie loswerden. Ohne Radikaldiät und ohne 4x die Woche Gym. Kostenloses Video, ca. 15 Minuten.',
    subline:
      'Ohne Radikaldiät, ohne 4x die Woche Gym und ohne bei Job oder Familie zurückzustecken. Auch wenn du den Großteil des Tages am Schreibtisch sitzt.',
    videoLabel: VIDEO_LABEL,
    knopf: KNOPF,
    imVideo: [
      'warum es bisher nicht geklappt hat, obwohl du eigentlich genau weißt, was du tun müsstest',
      'die FSP-Methode: wie ITler Ernährung und Bewegung so in ihren Schreibtischalltag einbauen, dass es auch in Projektphasen und Bereitschaftswochen läuft',
      ARZT_PUNKT,
      'wie das bei dir aussehen kann, ohne Job, Freunde oder Familie zu vernachlässigen',
    ],
    autorenzeile: 'M.Sc. Chemie · über 30 Personen begleitet',
  },
  danke: {
    seitentitel: 'Dein Abnehm-Guide für ITler – FS Performance Lab',
    beschreibung:
      'Wie ITler hartnäckiges Bauchfett neben Job und Familie loswerden. Danach: kostenlose Abnehmanalyse, 20 Minuten, online.',
    intro: `${INTRO_VORNE} als ITler den Unterschied machen.`,
    ctaText:
      'Wenn du nach dem Video wissen willst, wo du stehst und welche Hebel du als ITler wirklich angehen musst, buch dir eine kostenlose Abnehmanalyse.',
    fallstudienTitel: 'Drei Männer mit Schreibtischjob und vollem Kalender, die ich begleitet habe',
    fallstudien: [
      gregory('Über 10 Jahre ohne Bewegung am Schreibtisch. Mehrere Diäten probiert, aber bei Stress immer wieder in alte Gewohnheiten zurückgefallen.'),
      richard,
      robert(),
    ],
    bausteine: [
      <>Wir schauen auf <strong>deinen Alltag</strong>: Schreibtisch, Homeoffice, Projekte, Familie, Essen, Bewegung, Schlaf.</>,
      <>Wir finden <strong>den Fehler im System</strong>: woran es bisher gehakt hat, obwohl du eigentlich weißt, was zu tun ist.</>,
      HEBEL,
    ],
    fragen: [
      KOSTET,
      {
        frage: 'Ich weiß eigentlich, was ich tun müsste. Warum klappt es trotzdem nicht?',
        antwort:
          'Weil selten das Wissen fehlt, sondern die Umsetzung im Alltag. Wir setzen nicht bei Willenskraft an, sondern bei deinem Alltag. Wir bauen 3 bis 4 Hebel ein, und zwar so, dass sie auch in einer stressigen Projektphase laufen. Und wenn etwas nicht passt, passen wir an, statt neu anzufangen.',
      },
      {
        frage: 'Muss ich dafür ins Fitnessstudio?',
        antwort:
          'Nein. Das meiste passiert über Ernährung und mehr Bewegung im Alltag, auch im Homeoffice. Training gibt es in kurzen, effektiven Einheiten, die in deinen Kalender passen.',
      },
      {
        frage: 'Ich stecke gerade mitten in einem Projekt. Passt das trotzdem?',
        antwort:
          'Ja. Genau dafür ist es gebaut: Der Plan richtet sich nach deinem Kalender, nicht umgekehrt. Und ganz ehrlich: Nach dem Projekt kommt meistens das nächste.',
      },
      ARZT,
    ],
  },
}

/* ── Chemiker & Pharmazeuten ──────────────────────────────────────────── */

const chemie: Werbestrecke = {
  optInPfad: '/abnehm-guide-chemie',
  dankePfad: '/abnehm-guide-chemie/video',
  quelle: 'Video-Landingpage Chemie & Pharma (Werbeanzeige)',
  h1: { vor: 'Wie Chemiker und Pharmazeuten', gold: 'hartnäckiges Bauchfett', nach: 'neben Job und Familie loswerden' },
  video: null,
  optIn: {
    seitentitel: 'Kostenloser Abnehm-Guide für Chemie & Pharma: Bauchfett loswerden – FS Performance Lab',
    beschreibung:
      'Wie Chemiker und Pharmazeuten hartnäckiges Bauchfett neben Job und Familie loswerden. Ohne Radikaldiät und ohne 4x die Woche Gym. Kostenloses Video, ca. 15 Minuten.',
    subline:
      'Ohne Radikaldiät, ohne 4x die Woche Gym und ohne bei Job oder Familie zurückzustecken. Auch wenn du inzwischen mehr am Schreibtisch sitzt als im Labor.',
    videoLabel: VIDEO_LABEL,
    knopf: KNOPF,
    imVideo: [
      'warum du genau weißt, wie der Fettstoffwechsel funktioniert, und der Bauch trotzdem bleibt',
      'die FSP-Methode: wie Chemiker und Pharmazeuten Ernährung und Bewegung zwischen Meetings, Berichten und Audits so einbauen, dass es auch in stressigen Wochen läuft',
      ARZT_PUNKT,
      'wie das bei dir aussehen kann, ohne Job, Freunde oder Familie zu vernachlässigen',
    ],
    autorenzeile: 'M.Sc. Chemie · Doktorand am KIT · über 30 Personen begleitet',
  },
  danke: {
    seitentitel: 'Dein Abnehm-Guide für Chemie & Pharma – FS Performance Lab',
    beschreibung:
      'Wie Chemiker und Pharmazeuten hartnäckiges Bauchfett neben Job und Familie loswerden. Danach: kostenlose Abnehmanalyse, 20 Minuten, online.',
    intro: `${INTRO_VORNE} den Unterschied machen.`,
    ctaText:
      'Wenn du nach dem Video wissen willst, wo du stehst und welche Hebel du wirklich angehen musst, buch dir eine kostenlose Abnehmanalyse. Von Chemiker zu Chemiker.',
    fallstudienTitel: 'Drei Männer mit vollem Kalender und viel Schreibtisch, die ich begleitet habe',
    fallstudien: [
      gregory(
        'Über 10 Jahre ohne Bewegung am Schreibtisch, den Großteil des Tages in Meetings.',
        'Trotz 60-Stunden-Woche 30 kg weniger in 9 Monaten und wieder Freude an Bewegung.',
      ),
      richard,
      robert(),
    ],
    bausteine: [
      <>Wir schauen auf <strong>deinen Alltag</strong>: Meetings, Berichte, Dienstreisen, Familie, Essen, Bewegung, Schlaf.</>,
      <>Wir klären, <strong>woran es bisher gehakt hat</strong>, obwohl du die Theorie kennst. Wie im Labor: erst die Ausgangslage, dann der Plan.</>,
      HEBEL,
    ],
    fragen: [
      KOSTET,
      {
        frage: 'Ich kenne Fettstoffwechsel und Energiebilanz seit dem Studium. Was bringt mir das noch?',
        antwort:
          'Das Wissen hast du. Das Schwierige ist das Umsetzen. Wir setzen nicht bei Willenskraft an, sondern bei deinem Alltag, und bauen 3 bis 4 Hebel so ein, dass sie auch in stressigen Wochen laufen. Und was die meisten nur schätzen, messen wir: Energiebedarf, Mikronährstoffstatus und Eiweißbedarf.',
      },
      {
        frage: 'Muss ich dafür ins Fitnessstudio?',
        antwort:
          'Nein. Das meiste passiert über Ernährung und mehr Bewegung im Alltag, auch zwischen Meetings. Training gibt es in kurzen, effektiven Einheiten, die in deinen Kalender passen.',
      },
      {
        frage: 'Gerade steht ein Audit an. Soll ich nicht lieber warten, bis es ruhiger wird?',
        antwort:
          'Ehrlich gesagt: Genau das ist der häufigste Fehler. Nach dem Audit kommt meistens die nächste Deadline. Der Plan richtet sich nach deinem Kalender, nicht umgekehrt.',
      },
      {
        frage: 'Bist du Arzt?',
        antwort:
          'Nein. Ich bin selbst Chemiker und promoviere aktuell am KIT. Die Blutanalysen macht ein externes Labor, das auf Blutdiagnostik spezialisiert ist, und ich stelle keine Diagnosen.',
      },
    ],
  },
}

/* ── Finanzberater ────────────────────────────────────────────────────── */

const finanz: Werbestrecke = {
  optInPfad: '/abnehm-guide-finanz',
  dankePfad: '/abnehm-guide-finanz/video',
  quelle: 'Video-Landingpage Finanzberater (Werbeanzeige)',
  h1: { vor: 'Wie Finanzberater', gold: 'hartnäckiges Bauchfett', nach: 'neben Job und Familie loswerden' },
  video: null,
  optIn: {
    seitentitel: 'Kostenloser Abnehm-Guide für Finanzberater: Bauchfett loswerden – FS Performance Lab',
    beschreibung:
      'Wie Finanzberater hartnäckiges Bauchfett neben Job und Familie loswerden. Ohne Radikaldiät und ohne 4x die Woche Gym. Kostenloses Video, ca. 15 Minuten.',
    subline:
      'Ohne Radikaldiät, ohne 4x die Woche Gym und ohne bei Kunden, Job oder Familie zurückzustecken. Auch mit vollem Kalender und vielen Kundenterminen.',
    videoLabel: VIDEO_LABEL,
    knopf: KNOPF,
    imVideo: [
      'warum es bisher nicht geklappt hat, obwohl du dir mit viel Disziplin ein Kundenportfolio aufgebaut hast',
      'die FSP-Methode: wie Finanzberater Ernährung und Bewegung zwischen Kundenterminen, Geschäftsessen und Quartalsende so einbauen, dass es auch in vollen Wochen läuft',
      ARZT_PUNKT,
      'wie das bei dir aussehen kann, ohne Kunden, Familie oder dein Netzwerk zu vernachlässigen',
    ],
    autorenzeile: 'M.Sc. Chemie · über 30 Personen begleitet',
  },
  danke: {
    seitentitel: 'Dein Abnehm-Guide für Finanzberater – FS Performance Lab',
    beschreibung:
      'Wie Finanzberater hartnäckiges Bauchfett neben Job und Familie loswerden. Danach: kostenlose Abnehmanalyse, 20 Minuten, online.',
    intro: `${INTRO_VORNE} als Finanzberater den Unterschied machen.`,
    ctaText:
      'Wenn du nach dem Video wissen willst, wo du stehst und welche Hebel du als Finanzberater wirklich angehen musst, buch dir eine kostenlose Abnehmanalyse.',
    fallstudienTitel: 'Drei Männer mit vollem Kalender, die ich begleitet habe. Zwei davon aus deiner Branche.',
    // Robert vorne: Er ist selbst Finanzberater.
    fallstudien: [
      robert('16 kg weniger in 6 Monaten, mehr Fokus und Energie im Alltag und wieder voll leistungsfähig im Job.'),
      gregory('Über 10 Jahre ohne Bewegung am Schreibtisch.'),
      richard,
    ],
    bausteine: [
      <>Wir schauen auf <strong>deinen Alltag</strong>: Kundentermine, Geschäftsessen, Fahrten, Familie, Essen, Bewegung, Schlaf.</>,
      <>Wie bei einer guten Beratung: erst die Ausgangslage, dann die Strategie. Wir klären, <strong>woran es bisher gehakt hat</strong>.</>,
      HEBEL,
    ],
    fragen: [
      KOSTET,
      {
        frage: 'Ich habe schon viel probiert, und nichts hat gehalten. Warum sollte es diesmal anders sein?',
        antwort:
          'Weil wir nicht bei Willenskraft ansetzen, sondern bei deinem Alltag. Du brauchst keine 0815-Diät, die für jemanden mit Feierabend um 16 Uhr gemacht ist. Wir bauen 3 bis 4 Hebel ein, und zwar so, dass sie auch in einer vollen Terminwoche laufen. Und wenn etwas nicht passt, passen wir an, statt neu anzufangen.',
      },
      {
        frage: 'Ich habe ständig Geschäftsessen und Kundenevents. Geht das überhaupt?',
        antwort:
          'Ja. Wir finden Lösungen für Geschäftsessen, Kundenevents und Reisen, ohne dass du am Tisch auffällst. Dein Lieblingsessen bleibt.',
      },
      {
        frage: 'Muss ich dafür ins Fitnessstudio?',
        antwort:
          'Nein. Das meiste passiert über Ernährung und mehr Bewegung zwischen den Terminen. Training gibt es in kurzen, effektiven Einheiten, die in deinen Kalender passen.',
      },
      {
        frage: 'Gerade ist Quartalsende. Soll ich nicht lieber warten, bis es ruhiger wird?',
        antwort:
          'Ehrlich gesagt: Ruhiger wird es selten. Genau dafür ist es gebaut: Der Plan richtet sich nach deinem Kalender, nicht umgekehrt. Und mit mehr Energie bist du auch im Kundentermin wieder voll da.',
      },
      ARZT,
    ],
  },
}

export const WERBESTRECKEN = { it, chemie, finanz } as const

/** Alle Seiten der Werbestrecke — laufen ohne Navigation, siehe app/layout.tsx. */
export const WERBESEITEN_PFADE = Object.values(WERBESTRECKEN).flatMap((w) => [w.optInPfad, w.dankePfad])
