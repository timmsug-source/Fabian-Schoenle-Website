import { leseEinwilligung } from '@/lib/consent'

/**
 * Jede Anfrage über die Website wird dem Meta-Pixel als „Lead“ gemeldet:
 *   - Anfrageformular abgeschickt
 *   - Eintragung auf /kostenloses-video abgeschickt
 *   - Termin über Calendly gebucht (Fenster oder eingebetteter Kalender)
 *   - Direktnachricht aus der FAQ abgeschickt
 *
 * Bewusst nur dieses eine Ereignis: Fabian optimiert die Anzeigen auf „Lead“.
 * Früher gab es zusätzlich „Schedule“ und „Contact“.
 *
 * Gemeldet wird nur, dass es passiert ist, nie Name, E-Mail oder Telefon.
 */

/** Ereignisse, die erst nach einer Weiterleitung gesendet werden, siehe unten. */
export const META_AUSSTEHEND = 'fs_meta_ausstehend'

/**
 * Pro Besuch zählt eine Person nur einmal als Lead. Sonst ergäbe der übliche
 * Weg über die Werbung zwei: Eintragung auf /kostenloses-video und danach die
 * Buchung auf /danke.
 */
const LEAD_GEZAEHLT = 'fs_meta_lead'

function marketingErlaubt() {
  return leseEinwilligung()?.marketing === true
}

/** Merkt den Lead für diesen Besuch. false, wenn er schon gezählt war. */
function erstmalsGezaehlt(): boolean {
  try {
    if (sessionStorage.getItem(LEAD_GEZAEHLT)) return false
    sessionStorage.setItem(LEAD_GEZAEHLT, '1')
  } catch {
    // Ohne sessionStorage (z. B. privater Modus) zählt jede Anfrage einzeln.
  }
  return true
}

/**
 * Meldet einen Lead an den Pixel. Ohne Einwilligung „Marketing“ gibt es
 * keinen Pixel (MetaPixel.tsx lädt ihn erst dann), es wird also nichts gesendet.
 */
export function metaLead() {
  if (!marketingErlaubt() || !window.fbq || !erstmalsGezaehlt()) return
  window.fbq('track', 'Lead')
}

/**
 * Für Formulare, die direkt danach die Seite wechseln: Die Anfrage an Meta
 * würde vom Seitenwechsel abgebrochen. Der Lead wird deshalb vorgemerkt und
 * auf der nächsten Seite gesendet, sobald der Pixel dort startet.
 */
export function metaLeadNachWeiterleitung() {
  if (!marketingErlaubt() || !erstmalsGezaehlt()) return
  try {
    const liste: string[] = JSON.parse(sessionStorage.getItem(META_AUSSTEHEND) ?? '[]')
    sessionStorage.setItem(META_AUSSTEHEND, JSON.stringify([...liste, 'Lead']))
  } catch {
    // Ohne sessionStorage entfällt das eine Ereignis.
  }
}
