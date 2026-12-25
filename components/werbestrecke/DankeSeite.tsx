import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { SITE_NAME, SITE_URL } from '@/lib/constants'
import type { Werbestrecke } from '@/lib/werbestrecke'
import LandingFallstudien from '@/components/sections/LandingFallstudien'
import LandingVideo from '@/components/sections/LandingVideo'
import ScrollUnterstrich from '@/components/ui/ScrollUnterstrich'
import LandingTermin from '@/components/sections/LandingTermin'
import FAQSection from '@/components/sections/FAQSection'
import { Dachzeile, GoldHervorhebung } from '@/components/ui/GoldAkzente'

/**
 * Zweite Seite der Werbestrecke (Meta-Anzeigen): Video, Fallstudien, was die
 * Abnehmanalyse bringt, Termin, kurze Fragen. Hierher führt das Formular der
 * Opt-in-Seite.
 *
 * Eine Vorlage für alle Zielgruppen, die Texte stehen in lib/werbestrecke.tsx.
 * Läuft ohne Navigation — siehe WERBESEITEN_PFADE in app/layout.tsx.
 *
 * Bewusst hart auf `noindex, nofollow`: Werbeseiten gehören nicht in den Index.
 * Sie hätten sonst dieselben Suchbegriffe wie die Startseite, ohne deren Tiefe,
 * und würden ihr Konkurrenz machen. Deshalb hier fest gesetzt und nicht über
 * buildMetadata — UNTERSEITEN_NOINDEX kann irgendwann aufgehoben werden, diese
 * Seiten sollen trotzdem draußen bleiben.
 */
export function dankeMetadata(strecke: Werbestrecke): Metadata {
  return {
    title: { absolute: strecke.danke.seitentitel },
    description: strecke.danke.beschreibung,
    robots: { index: false, follow: false },
    alternates: { canonical: `${SITE_URL}${strecke.dankePfad}` },
  }
}

const nichtFuer = [
  'Wenn du 10 Kilo in 6 Wochen willst.',
  'Wenn du eine Radikaldiät suchst.',
]

const goldText = {
  backgroundImage: 'linear-gradient(#C9A84C, #E8D49A)',
  backgroundSize: '100% 1.2em',
  backgroundRepeat: 'repeat-y',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  backgroundClip: 'text',
} as const

function Haken({ id }: { id: string }) {
  return (
    /* Gleiche Form wie die Haken im Hero der Startseite */
    <svg width="38" height="38" viewBox="0 0 38 38" fill="none" className="flex-shrink-0" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#B8832A" />
          <stop offset="45%" stopColor="#C9A84C" />
          <stop offset="75%" stopColor="#F2D27A" />
          <stop offset="100%" stopColor="#C9A84C" />
        </linearGradient>
      </defs>
      <polygon
        points="5,21 10.38,24.62 14,27.5 22.55,18.18 33,8 24.45,19.82 14,32.5 8.62,26.38"
        fill={`url(#${id})`}
      />
    </svg>
  )
}

/**
 * Fuehrt zum Kalender weiter unten auf derselben Seite, nicht in einen neuen
 * Tab: Jeder Tabwechsel kostet Buchungen.
 */
function CtaKnopf({ label }: { label: string }) {
  return (
    <a
      href="#termin"
      className="cta-metal inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl font-inter font-semibold text-sm md:text-base transition-transform"
    >
      {label}
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </a>
  )
}

export default function DankeSeite({ strecke }: { strecke: Werbestrecke }) {
  const { h1, danke } = strecke
  return (
    <div style={{ background: '#060E1F' }}>

      <div className="relative overflow-hidden">
        {/* Gitter, Diagonalen und Lichtschein wie im Hero der Startseite. Die
            Maske blendet das Muster nach unten aus, damit es in den Seiten-
            hintergrund uebergeht statt hart abzubrechen. */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          preserveAspectRatio="none"
        >
          <defs>
            <pattern id="dk-grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="rgba(201,168,76,0.08)" strokeWidth="1" />
            </pattern>
            <pattern id="dk-diagonal" width="60" height="60" patternUnits="userSpaceOnUse">
              <line x1="0" y1="60" x2="60" y2="0" stroke="rgba(201,168,76,0.04)" strokeWidth="1" />
            </pattern>
            <radialGradient id="dk-glow-left" cx="20%" cy="20%" r="55%">
              <stop offset="0%" stopColor="rgba(201,168,76,0.18)" />
              <stop offset="60%" stopColor="rgba(201,168,76,0.05)" />
              <stop offset="100%" stopColor="rgba(201,168,76,0)" />
            </radialGradient>
            <radialGradient id="dk-glow-right" cx="85%" cy="10%" r="40%">
              <stop offset="0%" stopColor="rgba(201,168,76,0.1)" />
              <stop offset="100%" stopColor="rgba(201,168,76,0)" />
            </radialGradient>
            {/* Blendet erst im letzten Viertel aus — bei 60 Prozent begann der
                Verlauf schon auf Höhe des Videos und das Raster war im halben
                Hero nicht mehr zu sehen. */}
            <linearGradient id="dk-grid-fade" x1="0" y1="0" x2="0" y2="1">
              <stop offset="82%" stopColor="white" stopOpacity="1" />
              <stop offset="100%" stopColor="white" stopOpacity="0" />
            </linearGradient>
            <mask id="dk-fade-mask">
              <rect width="100%" height="100%" fill="url(#dk-grid-fade)" />
            </mask>
          </defs>
          <g mask="url(#dk-fade-mask)">
            <rect width="100%" height="100%" fill="url(#dk-grid)" />
            <rect width="100%" height="100%" fill="url(#dk-diagonal)" />
          </g>
          <rect width="100%" height="100%" fill="url(#dk-glow-left)" />
          <rect width="100%" height="100%" fill="url(#dk-glow-right)" />
        </svg>

      {/* Kopf: nur das Logo, keine Navigation */}
      <header className="relative pt-10 pb-2 flex justify-center">
        {/* Absichtlich ohne Verweis auf die Startseite: Auf einer Werbeseite
            ist jeder Link ein Ausstiegspunkt. */}
        <div className="flex items-center gap-3">
          {/* Freigestellte Fassung — steht direkt auf dem dunklen Grund, deshalb
              ohne Rundung. Die Datei ist nur 60x60 gross; sobald eine groessere
              vorliegt, hier tauschen. */}
          <Image
            src="/images/FS-Logo-60x60-transparenter-Hintergrund.png"
            alt=""
            width={60}
            height={60}
            className="object-contain"
            priority
          />
          <span className="flex flex-col leading-none">
            <span className="font-barlow font-semibold text-lg tracking-wide" style={{ color: '#E6E8EB' }}>
              Fabian Schönle
            </span>
            <span
              className="font-inter text-[10px] font-semibold uppercase tracking-[0.18em] mt-0.5"
              style={goldText}
            >
              {SITE_NAME}
            </span>
          </span>
        </div>
      </header>

      <section className="relative max-w-5xl mx-auto px-4 md:px-8 pt-8 pb-16 md:pb-24 flex flex-col items-center text-center">
        <Dachzeile>Dein Video ist freigeschaltet</Dachzeile>

        {/* Überschrift = Titel des Videos, wortgleich auf der Opt-in-Seite,
            mit derselben Hervorhebung an derselben Stelle. */}
        <h1 className="font-barlow font-bold text-[28px] md:text-5xl leading-[1.2] max-w-5xl mx-auto mb-6" style={{ color: '#E6E8EB' }}>
          {h1.vor} <GoldHervorhebung>{h1.gold}</GoldHervorhebung> {h1.nach}
        </h1>

        <p className="font-inter text-base md:text-lg leading-relaxed max-w-2xl mx-auto mb-10 md:mb-12" style={{ color: '#C6CDD5' }}>
          {danke.intro}
        </p>

        <div className="w-full max-w-4xl">
          <LandingVideo src={strecke.video} thumbnail={strecke.thumbnail} />
        </div>

        <p className="font-inter text-base md:text-lg leading-relaxed max-w-2xl mx-auto mt-10 mb-8" style={{ color: '#C6CDD5' }}>
          {danke.ctaText}
        </p>

        <CtaKnopf label="Kostenlose Abnehmanalyse buchen" />

        <p className="font-inter text-sm mt-5" style={{ color: '#7B8792' }}>
          20 Minuten · online · mit mir persönlich
        </p>
      </section>
      </div>

      {/* Personen, Zahlen und Reihenfolge je Zielgruppe in lib/werbestrecke.tsx */}
      <LandingFallstudien headline={danke.fallstudienTitel} fallstudien={danke.fallstudien} />

      {/* Was in der Analyse passiert */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-16 md:py-24">
        <h2 className="font-barlow font-bold text-3xl md:text-5xl leading-tight text-center mb-12 md:mb-16" style={{ color: '#E6E8EB' }}>
          <ScrollUnterstrich>
            Was du in der <span style={goldText}>Abnehmanalyse</span> bekommst
          </ScrollUnterstrich>
        </h2>

        {/* Vier Punkte, der letzte ist die Zusammenarbeit — als 2 × 2 */}
        <ul className="grid md:grid-cols-2 gap-5 md:gap-6 max-w-5xl mx-auto">
          {danke.bausteine.map((text, i) => (
            <li key={i} className="leistung-card karte-glow rounded-2xl p-7 flex items-start gap-4">
              <Haken id={`baustein-haken-${i}`} />
              <p className="font-inter text-sm md:text-base leading-relaxed" style={{ color: '#FFFFFF' }}>
                {text}
              </p>
            </li>
          ))}
        </ul>
      </section>

      {/* Für wen das nichts ist */}
      <section className="max-w-3xl mx-auto px-4 md:px-8 py-16 md:py-24">
        <h2 className="font-barlow font-bold text-3xl md:text-5xl leading-tight text-center mb-10 md:mb-12" style={{ color: '#E6E8EB' }}>
          <ScrollUnterstrich farbe="linear-gradient(90deg, #C0392B, #E35D50)" schein="0 0 10px rgba(227,93,80,0.55)">Für wen das nichts ist</ScrollUnterstrich>
        </h2>

        <ul className="flex flex-col gap-4">
          {nichtFuer.map((text) => (
            <li key={text} className="leistung-card rounded-2xl px-6 py-5 flex items-center gap-4">
              <span
                className="flex items-center justify-center w-10 h-10 rounded-full flex-shrink-0"
                style={{ border: '1px solid rgba(201,168,76,0.4)', color: '#C9A84C' }}
                aria-hidden="true"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
                </svg>
              </span>
              <p className="font-inter text-base md:text-lg leading-relaxed text-left" style={{ color: '#FFFFFF' }}>
                {text}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <LandingTermin id="termin" />

      {/* Kurze Fragen im Akkordeon der Startseite. Nur die erste offen: Alle
          offen zog den Abschnitt zu sehr in die Länge. Das Bild wächst nur mit,
          bis die ersten beiden Antworten offen sind. */}
      <FAQSection
        items={danke.fragen}
        label={false}
        title1="Kurze Fragen"
        ersteOffen
        bildHoeheBis={2}
        ohneNachricht
        ohneTrennlinie
        bild={{ src: '/images/Fabian-Schoenle-Blick-Kamera.webp', alt: 'Fabian Schönle', position: 'center 22%' }}
      />

      {/* Pflichtangaben — schlank statt vollem Footer */}
      <footer className="px-4 md:px-8 py-10" style={{ borderTop: '1px solid rgba(201,168,76,0.15)' }}>
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-inter text-xs" style={{ color: '#5B6773' }}>
            © {new Date().getFullYear()} {SITE_NAME} — Fabian Schönle
          </p>
          <div className="flex gap-6 font-inter text-xs" style={{ color: '#7B8792' }}>
            <Link href="/impressum" className="hover:text-white transition-colors">
              Impressum
            </Link>
            <Link href="/datenschutz" className="hover:text-white transition-colors">
              Datenschutz
            </Link>
          </div>
        </div>
      </footer>

    </div>
  )
}
