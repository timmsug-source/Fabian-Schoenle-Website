import DankeSeite, { dankeMetadata } from '@/components/werbestrecke/DankeSeite'
import { WERBESTRECKEN } from '@/lib/werbestrecke'

/** Video-Seite der Werbestrecke für Finanzberater. Texte in lib/werbestrecke.tsx. */
const strecke = WERBESTRECKEN.finanz

export const metadata = dankeMetadata(strecke)

// Eine Frage wechselt am 1. Februar 2027 (FINANZ_WECHSEL_AB in
// lib/werbestrecke.tsx). Stündlich neu erzeugen, damit das ohne neuen
// Deploy passiert.
export const revalidate = 3600

export default function Page() {
  return <DankeSeite strecke={strecke} />
}
