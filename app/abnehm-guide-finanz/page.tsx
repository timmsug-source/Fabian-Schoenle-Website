import OptInSeite, { optInMetadata } from '@/components/werbestrecke/OptInSeite'
import { WERBESTRECKEN } from '@/lib/werbestrecke'

/** Opt-in-Seite der Werbestrecke für Finanzberater. Texte in lib/werbestrecke.tsx. */
const strecke = WERBESTRECKEN.finanz

export const metadata = optInMetadata(strecke)

export default function Page() {
  return <OptInSeite strecke={strecke} />
}
