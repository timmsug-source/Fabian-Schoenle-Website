'use client'

import Image from 'next/image'
import { useState } from 'react'

/**
 * Videoplatz der Landingpage. Zeigt dauerhaft das Vorschaubild; die Videodatei
 * wird erst nach einem Klick geladen — bei 40 MB und mehr sonst ein spürbarer
 * Datenverbrauch für jeden, der die Seite nur überfliegt.
 *
 * Jede Zielgruppe hat ihr eigenes Video (`video` in lib/werbestrecke.tsx).
 * Solange dort null steht, zeigt der Knopf „Video folgt in Kürze“. Sobald die
 * Datei unter public/videos liegt, dort den Pfad eintragen — der Knopf
 * schaltet dann auf den Player um.
 * Die allgemeine Strecke (/danke) übergibt kein Video und zeigt deshalb
 * ebenfalls „Video folgt in Kürze“.
 */
// Standbild aus vsl.mp4 in voller Auflösung, dasselbe wie auf /kostenloses-video
const POSTER_SRC = '/images/lp-video-setup.jpg'

type LandingVideoProps = {
  src?: string | null
  /** Eigenes Vorschaubild mit eingebautem Play-Knopf. Der goldene Knopf und der
      Schleier entfallen dann, sie würden Gesicht und Titel verdecken. */
  thumbnail?: { src: string; alt: string }
}

export default function LandingVideo({ src: VIDEO_SRC = null, thumbnail }: LandingVideoProps) {
  const poster = thumbnail?.src ?? POSTER_SRC
  const [geladen, setGeladen] = useState(false)

  return (
    <div
      className="relative aspect-video rounded-xl overflow-hidden"
      style={{ background: '#0B1525', border: '1px solid rgba(201,168,76,0.3)', boxShadow: '0 0 34px rgba(201,168,76,0.12)' }}
    >
      {geladen && VIDEO_SRC ? (
        <video className="absolute inset-0 w-full h-full object-cover" src={VIDEO_SRC} poster={poster} controls autoPlay playsInline />
      ) : (
        <>
          <Image src={poster} alt={thumbnail?.alt ?? ''} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 900px" priority />
          {/* Leichter Schleier wie auf /kostenloses-video: Fabian und das Setup
              sollen klar zu erkennen sein. */}
          {!thumbnail && (
            <div
              className="absolute inset-0"
              style={{ background: 'linear-gradient(180deg, rgba(6,14,31,0.12) 0%, rgba(6,14,31,0.18) 55%, rgba(6,14,31,0.55) 100%)' }}
            />
          )}

          <button
            type="button"
            onClick={() => VIDEO_SRC && setGeladen(true)}
            disabled={!VIDEO_SRC}
            className="absolute inset-0 w-full h-full flex items-center justify-center group"
            aria-label={VIDEO_SRC ? 'Video abspielen' : 'Video folgt in Kürze'}
          >
            {/* Knopf genau in der Mitte, der Hinweis getrennt am unteren Rand */}
            {!thumbnail && (
              <span
                className="flex items-center justify-center w-12 h-12 md:w-20 md:h-20 rounded-full transition-transform group-hover:scale-105"
                style={{ background: 'linear-gradient(135deg, #C9A84C, #E8D49A)' }}
              >
                <svg width="26" height="26" viewBox="0 0 24 24" fill="#0B1525" aria-hidden="true">
                  <path d="M8 5.5v13l11-6.5z" />
                </svg>
              </span>
            )}
            {!VIDEO_SRC && (
              <span className="absolute inset-x-0 bottom-[5%] md:bottom-[7%] text-center font-inter text-[10px] md:text-xs font-semibold uppercase tracking-widest" style={{ color: '#E8D49A' }}>
                Video folgt in Kürze
              </span>
            )}
          </button>
        </>
      )}
    </div>
  )
}
