import { cms, txt } from '@/lib/cms-text'
import { Rich } from '@/components/Rich'

/**
 * Ein Beispielwert mit Skala. Alle Angaben in Prozent der Skalenbreite.
 * Reine Veranschaulichung — die Fußzeile der Sektion sagt das dazu.
 */
type Messwert = {
  name: string
  wert: string
  status: string
  /** Goldener Zielbereich: Anfang und Ende */
  von: number
  bis: number
  /** Position des Strichs */
  marke: number
}

type Pillar = {
  /**
   * Feste Nummer für die CMS-Felder loesung_pillarN_headline / _body. Bleibt
   * gleich, auch wenn Zeilen wegfallen — sonst rutschten die CMS-Texte in die
   * falsche Zeile. Nr. 2 war die DNA-Analyse (Dez. 2026 entfernt).
   */
  nr: number
  headline: string
  body: string
  messwerte: [Messwert, Messwert]
}

const pillars: Pillar[] = [
  {
    nr: 1,
    headline: 'Blutanalyse',
    body: 'Wir schauen auf deine aktuelle Versorgung: Hormonstatus, Mikronährstoffe und Entzündungsmarker.',
    messwerte: [
      { name: 'Testosteron', wert: '24 nmol/l', status: 'Im Optimum', von: 45, bis: 85, marke: 66.5 },
      // Skala 0–200 nmol/l: Strich bei 130, Zielbereich 80–160
      { name: 'Vitamin D', wert: '130 nmol/l', status: 'Optimal versorgt', von: 40, bis: 80, marke: 65 },
    ],
  },
  {
    nr: 3,
    headline: 'Ernährung',
    body: 'Kein Verbotskatalog, kein Verzicht – sondern ein Ernährungsansatz, der zu deinem Stoffwechsel, deinem Alltag und deinen Zielen passt.',
    messwerte: [
      { name: 'Proteinzufuhr', wert: '1,8 g/kg', status: 'Im Zielbereich', von: 48, bis: 78, marke: 61 },
      { name: 'Ballaststoffe', wert: '31 g/Tag', status: 'Optimal versorgt', von: 50, bis: 90, marke: 64.5 },
    ],
  },
  {
    nr: 4,
    headline: 'Training',
    body: 'So aufgebaut, dass es dir Spaß macht und jederzeit an deine aktuelle Lebenssituation und Zielsetzung angepasst ist.',
    messwerte: [
      { name: 'Kraftzuwachs', wert: '+11 %', status: 'In 8 Wochen', von: 50, bis: 100, marke: 73 },
      { name: 'VO₂max', wert: '49', status: 'Sehr gut', von: 60, bis: 100, marke: 75 },
    ],
  },
  {
    nr: 5,
    headline: 'Schlaf & Regeneration',
    body: 'Schlechter Schlaf sabotiert alles andere. Deshalb schauen wir genau hin und beheben systematisch, was deine Regeneration aktuell blockiert.',
    messwerte: [
      { name: 'Tiefschlaf', wert: '1 h 18 min', status: 'Gute Erholung', von: 45, bis: 80, marke: 58.5 },
      { name: 'REM-Schlaf', wert: '1 h 46 min', status: 'Im Zielbereich', von: 45, bis: 80, marke: 64.5 },
    ],
  },
  {
    nr: 6,
    headline: 'Tracking & Anpassung',
    body: 'Keine Excel-Listen, kein nerviges Tracken – sondern alles kompakt in einer App, über die wir die für dich wichtigsten Parameter im Blick behalten.',
    messwerte: [
      { name: 'Gewichtstrend', wert: '89,4 kg', status: '3,6 kg weniger', von: 25, bis: 55, marke: 48.5 },
      { name: 'Wohlbefinden', wert: '8,2 von 10', status: 'Stabil hoch', von: 70, bis: 100, marke: 82 },
    ],
  },
]

const TRENNLINIE = '1px solid rgba(161,169,179,0.2)'

function MesswertAnzeige({ name, wert, status, von, bis, marke }: Messwert) {
  return (
    <div className="min-w-0">
      <p className="font-inter text-sm md:text-[15px] leading-snug" style={{ color: '#AEB4BD' }}>{name}</p>
      <p className="font-barlow font-bold text-[26px] md:text-[32px] leading-tight mt-2" style={{ color: '#E6E8EB' }}>{wert}</p>
      {/* Skala: dunkel = gesamte Spanne, gold = Zielbereich, Strich = Wert */}
      <div className="relative h-2 mt-4 mb-4" style={{ background: '#182A3A' }} aria-hidden="true">
        <span className="absolute inset-y-0" style={{ left: `${von}%`, width: `${bis - von}%`, background: '#8A5D1F' }} />
        <span className="absolute -inset-y-1.5 w-1 -translate-x-1/2" style={{ left: `${marke}%`, background: '#F2D27A' }} />
      </div>
      <p className="font-inter font-medium text-sm md:text-[15px] leading-snug" style={{ color: '#E8D49A' }}>{status}</p>
    </div>
  )
}

export default function LoesungsSection({ content = {} }: { content?: Record<string, string> }) {
  return (
    <section id="methode" className="relative overflow-hidden" style={{ background: '#060E1F' }}>
      <div className="relative max-w-7xl mx-auto px-4 md:px-8 py-20 md:py-28">

        {/* Kopf: Überschrift links, Einleitung rechts auf Höhe der letzten Zeile */}
        <div
          className="grid grid-cols-1 lg:grid-cols-[58.5%_1fr] gap-6 lg:gap-0 lg:items-end pb-10 md:pb-14 animate-fade-up"
          style={{ borderBottom: '2px solid #C9A84C' }}
        >
          <h2 className="font-barlow font-bold text-4xl md:text-[56px] leading-[1.08]" style={{ color: '#E6E8EB' }}>
            <span className="block" {...cms('loesung_title_1')}>{txt(content, 'loesung_title_1', 'Eine datenbasierte Strategie')}</span>{' '}
            <span className="block [text-wrap:balance]" {...cms('loesung_title_2')}>{txt(content, 'loesung_title_2', 'durch einen präzisen und individuellen Ansatz')}</span>
          </h2>
          <Rich as="p" className="font-inter text-base md:text-lg leading-relaxed" style={{ color: '#D5D9DE' }} cms="loesung_intro" html={txt(content, 'loesung_intro', 'Wir schauen ganz genau hin, was deine Leistungsfähigkeit aktuell limitiert – und stellen dann genau die Hebel ein, die bei dir den Unterschied machen.')} />
        </div>

        {/* Je Baustein eine Zeile: links worum es geht, rechts zwei Beispielwerte */}
        {pillars.map((pillar) => (
          <div
            key={pillar.nr}
            className="grid grid-cols-1 lg:grid-cols-[54.5%_1fr] gap-8 lg:gap-0 py-9 animate-fade-up"
            style={{ borderBottom: TRENNLINIE }}
          >
            <div className="lg:pr-16">
              <h3 {...cms(`loesung_pillar${pillar.nr}_headline`)} className="font-barlow font-bold text-[28px] md:text-[34px] leading-tight mb-2.5" style={{ color: '#E8D49A' }}>
                {txt(content, `loesung_pillar${pillar.nr}_headline`, pillar.headline)}
              </h3>
              <Rich as="p" className="font-inter text-base md:text-[17px] leading-relaxed max-w-2xl" style={{ color: '#D5D9DE' }} cms={`loesung_pillar${pillar.nr}_body`} html={txt(content, `loesung_pillar${pillar.nr}_body`, pillar.body)} />
            </div>
            <div className="grid grid-cols-2 gap-6 md:gap-8">
              {pillar.messwerte.map((m) => <MesswertAnzeige key={m.name} {...m} />)}
            </div>
          </div>
        ))}

        <p className="font-inter text-sm md:text-[15px] leading-relaxed mt-6" style={{ color: '#AEB4BD' }}>
          Beispielwerte zur Veranschaulichung. Der goldene Bereich zeigt den Zielbereich.
        </p>

      </div>
    </section>
  )
}
