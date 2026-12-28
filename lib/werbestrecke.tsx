import type { LandingFallstudie } from '@/components/sections/LandingFallstudien'

/**
 * Texte der Werbestrecke, je Zielgruppe eine Opt-in-Seite und eine Video-Seite.
 *
 * Fabian schaltet Anzeigen für drei Zielgruppen. Die ältere, allgemeine
 * Strecke /kostenloses-video → /danke bleibt daneben unverändert bestehen.
 * Aufbau und Gestaltung der Seiten sind gleich (components/werbestrecke), nur
 * die Texte unterscheiden sich. Sie stehen alle hier, damit man die drei
 * Fassungen nebeneinander vergleichen kann.
 *
 * Quelle: „Finale Copy · Abnehm-Guide-Kampagne“ (Copy-Freelancer, Dez. 2026),
 * Texte 1:1 übernommen. Im Dokument heißen die Video-Seiten noch /danke-…,
 * sie liegen inzwischen unter /abnehm-guide-…/video.
 */

export type Frage = { frage: string; antwort: string }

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
  /** Video für die Video-Seite. null, solange es noch nicht geschnitten ist. */
  video: string | null
  /** Vorschaubild auf beiden Seiten, der Titel steht schon im Bild. */
  thumbnail: { src: string; alt: string }
  optIn: {
    seitentitel: string
    beschreibung: string
    /** Kleinere Zeile direkt über der Überschrift */
    vorzeile: string
    subline: string
    imVideo: string[]
    /** Steht hinter „Fabian Schönle · “ neben dem Foto */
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
    /** Wird bei jedem Aufruf gelesen, damit datumsabhängige Fragen umschalten. */
    fragen: Frage[]
  }
}

/* ── Gemeinsame Bausteine ─────────────────────────────────────────────── */

/** Texte rund um Vorschau, Knopf und Eintragungs-Popup — für alle Zielgruppen gleich. */
export const OPT_IN_GEMEINSAM = {
  videoLabel: 'Kostenloser Abnehm-Guide als Video · ca. 20 Min.',
  knopf: 'Abnehm-Guide kostenlos freischalten',
  knopfUnterzeile: 'Kostenlos · sofort freigeschaltet',
  popup: {
    titel: 'Fast geschafft: Trag dich ein und schalte deinen Abnehm-Guide frei.',
    platzhalter: { name: 'Vorname', email: 'E-Mail-Adresse', telefon: 'Handynummer' },
    knopf: 'Abnehm-Guide jetzt freischalten',
    unterKnopf: 'Du siehst das Video direkt im Anschluss.',
  },
} as const

const ARZT_SATZ = 'Und warum „beim Arzt ist alles okay“ nicht heißt, dass du dich fit fühlst.'

/**
 * Personen der Fallstudien. Zahlen wie auf der Startseite, Ausnahme Richard:
 * hier auf 14 kg gerundet (Startseite 13,5 kg), so in der Copy.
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

const KOSTET: Frage = {
  frage: 'Kostet das etwas?',
  antwort: 'Nein. Die Abnehmanalyse ist kostenlos und unverbindlich.',
}

const ALLEIN: Frage = {
  frage: 'Kann ich das auch allein umsetzen?',
  antwort:
    'Ja. Die 5 Fehler und die 5 Dinge aus dem Video kannst du ab heute angehen. Was die meisten allein nicht herausfinden: welche 3 bis 4 Hebel bei ihnen am meisten bringen und in welcher Reihenfolge. Genau dafür ist die Abnehmanalyse da.',
}

const BUCHEN: Frage = {
  frage: 'Muss ich danach etwas buchen?',
  antwort:
    'Nein. In den 20 Minuten geht es um dich: deinen Alltag, woran es bisher gehakt hat und deine ersten Hebel. Wenn ich glaube, dass ich dir helfen kann, zeige ich dir am Ende, wie eine Zusammenarbeit aussieht. Wenn nicht, sage ich dir das auch.',
}

const ARZT: Frage = {
  frage: 'Bist du Arzt?',
  antwort: 'Nein. Ich bin Chemiker. Die Blutanalysen macht ein externes Labor, und ich stelle keine Diagnosen.',
}

const HEBEL = <>Du gehst mit <strong>den ein, zwei Hebeln</strong> raus, mit denen du sofort anfangen kannst. Auch ohne Zusammenarbeit.</>
const ZUSAMMENARBEIT = <>Wenn es passt, zeige ich dir, <strong>wie eine Zusammenarbeit aussehen würde</strong>. Entscheiden kannst du danach in Ruhe.</>

/* ── ITler ────────────────────────────────────────────────────────────── */

const it: Werbestrecke = {
  optInPfad: '/abnehm-guide-it',
  dankePfad: '/abnehm-guide-it/video',
  quelle: 'Video-Landingpage ITler (Werbeanzeige)',
  h1: { vor: 'Wie ITler', gold: 'hartnäckiges Bauchfett', nach: 'neben Job und Familie loswerden' },
  video: '/videos/vsl-it.mp4',
  thumbnail: {
    src: '/images/vsl-thumbnail-it.webp',
    alt: 'Abnehm-Guide für ITler ab 30: in 2027 endlich Bauchfett verlieren, obwohl du weißt, was zu tun ist',
  },
  optIn: {
    seitentitel: 'Kostenloser Abnehm-Guide für ITler: Bauchfett loswerden – FS Performance Lab',
    beschreibung:
      'Wie ITler hartnäckiges Bauchfett neben Job und Familie loswerden. Ohne Radikaldiät und ohne 5x die Woche Gym. Kostenloser Abnehm-Guide als Video, ca. 20 Minuten.',
    vorzeile: 'ITler lösen jeden Tag komplexe Probleme. Beim eigenen Bauch kommen die meisten seit Jahren nicht weiter.',
    subline:
      'Ohne Radikaldiät, ohne 5x die Woche Gym und ohne Verzicht auf dein Lieblingsessen. Auch wenn du fünf Stunden am Stück vor dem Rechner sitzt.',
    imVideo: [
      'warum Bauchfett bei einem Schreibtischjob so hartnäckig ist, und warum das nichts mit Disziplin zu tun hat',
      'die 5 Fehler, die fast alle ITler machen, bei denen es nicht klappt. Fehler 1: „Wenn das Projekt durch ist, fang ich an.“',
      `warum du einen Fehler im System nie durch Raten beheben würdest, beim eigenen Körper aber genau das tust. ${ARZT_SATZ}`,
      'die FSP-Methode: wie du 3 bis 4 Hebel so in deinen Schreibtischalltag einbaust, dass sie auch in Projektphasen und Bereitschaftswochen laufen',
    ],
    autorenzeile: 'Chemiker (M.Sc.) · über 30 Männer mit vollem Kalender begleitet',
  },
  danke: {
    seitentitel: 'Dein Abnehm-Guide für ITler – FS Performance Lab',
    beschreibung:
      'Wie ITler hartnäckiges Bauchfett neben Job und Familie loswerden. Danach: kostenlose Abnehmanalyse, 20 Minuten, online.',
    intro:
      'Nimm dir jetzt 20 Minuten. Du siehst die 5 Fehler, an denen es bei fast allen ITlern scheitert, und was du stattdessen tust. Am Ende zeige ich dir, wie du herausfindest, welche Hebel bei dir den Unterschied machen.',
    ctaText:
      'Du willst wissen, wo du stehst und welche Hebel du als ITler zuerst angehen solltest? Dann buch dir eine kostenlose Abnehmanalyse.',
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
      ZUSAMMENARBEIT,
    ],
    fragen: [
      KOSTET,
      ALLEIN,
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
      BUCHEN,
      ARZT,
    ],
  },
}

/* ── Chemie & Pharma ──────────────────────────────────────────────────── */

const chemie: Werbestrecke = {
  optInPfad: '/abnehm-guide-chemie',
  dankePfad: '/abnehm-guide-chemie/video',
  quelle: 'Video-Landingpage Chemie & Pharma (Werbeanzeige)',
  h1: { vor: 'Wie Chemiker und Pharmaleute', gold: 'hartnäckiges Bauchfett', nach: 'neben Job und Familie loswerden' },
  video: '/videos/vsl-chemie.mp4',
  thumbnail: {
    src: '/images/vsl-thumbnail-chemie.webp',
    alt: 'Abnehm-Guide für Chemiker & Pharma ab 30: in 2027 endlich Bauchfett verlieren, obwohl du den Stoffwechsel kennst',
  },
  optIn: {
    seitentitel: 'Kostenloser Abnehm-Guide für Chemie & Pharma: Bauchfett loswerden – FS Performance Lab',
    beschreibung:
      'Wie Chemiker und Pharmaleute hartnäckiges Bauchfett neben Job und Familie loswerden. Ohne Radikaldiät und ohne 5x die Woche Gym. Kostenloser Abnehm-Guide als Video, ca. 20 Minuten.',
    vorzeile:
      'Viele in Chemie und Pharma wissen genau, wie der Fettstoffwechsel funktioniert. Den eigenen Bauch werden trotzdem die wenigsten los.',
    subline:
      'Ohne Radikaldiät, ohne 5x die Woche Gym und ohne bei Job oder Familie zurückzustecken. Auch wenn du inzwischen mehr in Meetings sitzt als im Labor.',
    imVideo: [
      'warum du genau weißt, wie der Fettstoffwechsel funktioniert, und der Bauch trotzdem bleibt',
      'warum Bauchfett nicht gleich Bauchfett ist, und was zwei Wochen zu wenig Schlaf mit dem Fett um deine Organe machen',
      'die 5 Fehler, die fast alle in Chemie und Pharma machen, bei denen es nicht klappt. Fehler 1: „Wenn es im Job ruhiger wird, fang ich an.“',
      `warum kein Chemiker eine Messreihe ohne Blindwert startet, beim eigenen Körper aber fast alle. ${ARZT_SATZ}`,
      'die FSP-Methode: wie du 3 bis 4 Hebel zwischen Meetings, Berichten und Audits so einbaust, dass sie auch in stressigen Wochen laufen',
    ],
    autorenzeile: 'selbst Chemiker, promoviert am KIT · über 30 Männer mit vollem Kalender begleitet',
  },
  danke: {
    seitentitel: 'Dein Abnehm-Guide für Chemie & Pharma – FS Performance Lab',
    beschreibung:
      'Wie Chemiker und Pharmaleute hartnäckiges Bauchfett neben Job und Familie loswerden. Danach: kostenlose Abnehmanalyse, 20 Minuten, online.',
    intro:
      'Nimm dir jetzt 20 Minuten. Du siehst, warum Bauchfett nicht gleich Bauchfett ist, an welchen 5 Fehlern es in Chemie und Pharma fast immer scheitert und was du stattdessen tust. Am Ende zeige ich dir, wie du herausfindest, welche Hebel bei dir den Unterschied machen.',
    ctaText:
      'Du willst wissen, wo du stehst und welche Hebel du zuerst angehen solltest? Dann buch dir eine kostenlose Abnehmanalyse. Von einem, der selbst aus der Chemie kommt.',
    fallstudienTitel: 'Drei Männer mit vollem Kalender und viel Schreibtisch, die ich begleitet habe',
    fallstudien: [
      gregory(
        'Über 10 Jahre ohne Bewegung am Schreibtisch.',
        '30 kg weniger in 9 Monaten, obwohl er den Großteil seines Tages in Meetings verbringt. Und wieder Freude an Bewegung.',
      ),
      richard,
      robert(),
    ],
    bausteine: [
      <>Wir schauen auf <strong>deinen Alltag</strong>: Meetings, Berichte, Dienstreisen, Familie, Essen, Bewegung, Schlaf.</>,
      <>Wir klären, <strong>woran es bisher gehakt hat</strong>, obwohl du die Theorie kennst. Wie im Labor: erst der Blindwert, dann die Messreihe.</>,
      HEBEL,
      ZUSAMMENARBEIT,
    ],
    fragen: [
      KOSTET,
      ALLEIN,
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
        frage: 'Gerade ist im Job viel los. Soll ich nicht lieber warten, bis es ruhiger wird?',
        antwort:
          'Ehrlich gesagt: Genau das ist Fehler 1 aus dem Video. Nach der einen Deadline kommt meistens die nächste. Der Plan richtet sich nach deinem Kalender, nicht umgekehrt.',
      },
      BUCHEN,
      {
        frage: 'Bist du Arzt?',
        antwort:
          'Nein. Ich bin selbst Chemiker und promoviere aktuell am KIT. Die Blutanalysen macht ein externes Labor, das auf Blutdiagnostik spezialisiert ist, und ich stelle keine Diagnosen.',
      },
    ],
  },
}

/* ── Finanzberater ────────────────────────────────────────────────────── */

/**
 * Frage 6 auf der Finanz-Seite wechselt laut Copy am 1. Februar 2027 von
 * „Jahresende“ auf „Quartalsende“. Die Seite wird deshalb regelmäßig neu
 * erzeugt (revalidate in app/abnehm-guide-finanz/video/page.tsx) und schaltet
 * von selbst um.
 */
export const FINANZ_WECHSEL_AB = new Date('2027-02-01T00:00:00+01:00')

function finanzWarten(): Frage {
  return Date.now() < FINANZ_WECHSEL_AB.getTime()
    ? {
        frage: 'Gerade ist Jahresende. Soll ich nicht lieber bis Januar warten?',
        antwort:
          'Ehrlich gesagt: Genau das ist Fehler 1 aus dem Video. Im Januar kommen die Jahresgespräche, im März das Quartalsende. Ruhiger wird es selten. Der Plan richtet sich nach deinem Kalender, nicht umgekehrt. Und mit mehr Energie bist du auch im Kundentermin wieder voll da.',
      }
    : {
        frage: 'Gerade ist Quartalsende. Soll ich nicht lieber warten, bis es ruhiger wird?',
        antwort:
          'Ehrlich gesagt: Ruhiger wird es selten. Genau dafür ist es gebaut: Der Plan richtet sich nach deinem Kalender, nicht umgekehrt. Und mit mehr Energie bist du auch im Kundentermin wieder voll da.',
      }
}

const finanz: Werbestrecke = {
  optInPfad: '/abnehm-guide-finanz',
  dankePfad: '/abnehm-guide-finanz/video',
  quelle: 'Video-Landingpage Finanzberater (Werbeanzeige)',
  h1: { vor: 'Wie Finanzberater', gold: 'hartnäckiges Bauchfett', nach: 'neben Job und Familie loswerden' },
  video: '/videos/vsl-finanz.mp4',
  thumbnail: {
    src: '/images/vsl-thumbnail-finanz.webp',
    alt: 'Abnehm-Guide für Finanzberater ab 30: in 2027 endlich Bauchfett verlieren, trotz vollem Kalender',
  },
  optIn: {
    seitentitel: 'Kostenloser Abnehm-Guide für Finanzberater: Bauchfett loswerden – FS Performance Lab',
    beschreibung:
      'Wie Finanzberater hartnäckiges Bauchfett neben Job und Familie loswerden. Ohne klassische Diät und ohne 5x die Woche Gym. Kostenloser Abnehm-Guide als Video, ca. 20 Minuten.',
    vorzeile:
      'Viele Finanzberater machen beim Abnehmen eigentlich vieles richtig. Und trotzdem spannt das Hemd jedes Jahr ein bisschen mehr.',
    subline:
      'Ohne klassische Diät, die dich den halben Tag müde, hungrig und unkonzentriert macht. Ohne 5x die Woche Gym. Und ohne bei Kunden oder Familie zurückzustecken.',
    imVideo: [
      'warum es bisher nicht geklappt hat, obwohl du dir mit viel Disziplin ein Kundenportfolio aufgebaut hast',
      'die 5 Fehler, die fast alle Finanzberater machen, bei denen es nicht klappt. Fehler 1: „Im neuen Jahr fang ich an.“',
      `warum du keinem Kunden eine Anlage empfehlen würdest, ohne seine Ausgangslage zu kennen, beim eigenen Körper aber genau das tust. ${ARZT_SATZ}`,
      'die FSP-Methode: wie du 3 bis 4 Hebel zwischen Kundenterminen, Geschäftsessen und Quartalsende so einbaust, dass du abnimmst und gleichzeitig mehr Energie für deine Termine hast',
    ],
    autorenzeile: 'Chemiker (M.Sc.) · über 30 Männer mit vollem Kalender begleitet',
  },
  danke: {
    seitentitel: 'Dein Abnehm-Guide für Finanzberater – FS Performance Lab',
    beschreibung:
      'Wie Finanzberater hartnäckiges Bauchfett neben Job und Familie loswerden. Danach: kostenlose Abnehmanalyse, 20 Minuten, online.',
    intro:
      'Nimm dir jetzt 20 Minuten. Du siehst die 5 Fehler, an denen es bei fast allen Finanzberatern scheitert, und was du stattdessen tust. Am Ende zeige ich dir, wie du herausfindest, welche Hebel bei dir den Unterschied machen.',
    ctaText:
      'Du willst wissen, wo du stehst und welche Hebel du als Finanzberater zuerst angehen solltest? Dann buch dir eine kostenlose Abnehmanalyse.',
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
      ZUSAMMENARBEIT,
    ],
    get fragen() {
      return [
        KOSTET,
        ALLEIN,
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
        finanzWarten(),
        BUCHEN,
        ARZT,
      ]
    },
  },
}

export const WERBESTRECKEN = { it, chemie, finanz } as const

/** Alle Seiten der Werbestrecke — laufen ohne Navigation, siehe app/layout.tsx. */
export const WERBESEITEN_PFADE = Object.values(WERBESTRECKEN).flatMap((w) => [w.optInPfad, w.dankePfad])
