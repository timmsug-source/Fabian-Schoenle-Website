import DankeSeite, { dankeMetadata } from '@/components/werbestrecke/DankeSeite'
import { WERBESTRECKEN } from '@/lib/werbestrecke'

/** Danke-Seite der Werbestrecke für Chemiker & Pharmazeuten. Texte in lib/werbestrecke.tsx. */
const strecke = WERBESTRECKEN.chemie

export const metadata = dankeMetadata(strecke)

export default function Page() {
  return <DankeSeite strecke={strecke} />
}
