import Link from 'next/link'

/**
 * Dezenter Textlink mit Pfeil auf eine andere Unterseite, z. B. von den
 * Fallstudien zur Abnehmcoaching-Seite.
 *
 * Interne Links helfen Google, die Unterseiten zu finden und einzuordnen.
 * Deshalb als eigenes Element statt im Fließtext: Viele Texte kommen aus dem
 * CMS, ein eingebauter Link verschwände beim nächsten Bearbeiten.
 */
export default function WeiterLink({
  href,
  children,
  className = '',
  cmsFeld,
}: {
  href: string
  children: React.ReactNode
  className?: string
  /** CMS-Schlüssel des Linktexts, für den visuellen Editor im Website-Hub */
  cmsFeld?: string
}) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-1.5 font-inter text-sm md:text-base font-semibold transition-opacity hover:opacity-80 ${className}`}
      style={{ color: '#E8D49A' }}
    >
      <span className="underline underline-offset-4 decoration-[rgba(232,212,154,0.4)]" {...(cmsFeld ? { 'data-cms': cmsFeld } : {})}>
        {children}
      </span>
      <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
        <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </Link>
  )
}
