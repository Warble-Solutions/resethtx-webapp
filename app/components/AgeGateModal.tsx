'use client'

import { useEffect, useState, useSyncExternalStore } from 'react'
import Image from 'next/image'
import { usePathname } from 'next/navigation'

const AGE_GATE_KEY = 'resethtx_age_verified_21'
const AGE_GATE_EVENT = 'resethtx-age-gate-change'
const COOKIE_MAX_AGE_SECONDS = 60 * 60 * 24 * 30 // 30 days

function isAgeVerified(): boolean {
  if (typeof window === 'undefined') return false

  try {
    if (window.localStorage.getItem(AGE_GATE_KEY) === 'true') {
      return true
    }
  } catch {
    // Ignore storage restrictions in private browsing
  }

  try {
    const cookies = document.cookie.split(';')
    for (const part of cookies) {
      const [key, val] = part.trim().split('=')
      if (key === AGE_GATE_KEY && val === 'true') {
        return true
      }
    }
  } catch {
    // Ignore cookie read restrictions
  }

  return false
}

function persistAgeVerification(): void {
  try {
    window.localStorage.setItem(AGE_GATE_KEY, 'true')
  } catch {
    // Ignore storage restrictions
  }

  try {
    const secureFlag = window.location.protocol === 'https:' ? '; Secure' : ''
    document.cookie = `${AGE_GATE_KEY}=true; max-age=${COOKIE_MAX_AGE_SECONDS}; path=/; SameSite=Lax${secureFlag}`
  } catch {
    // Ignore cookie write restrictions
  }

  window.dispatchEvent(new Event(AGE_GATE_EVENT))
}

function subscribeAgeGate(callback: () => void): () => void {
  window.addEventListener('storage', callback)
  window.addEventListener(AGE_GATE_EVENT, callback)
  return () => {
    window.removeEventListener('storage', callback)
    window.removeEventListener(AGE_GATE_EVENT, callback)
  }
}

function getAgeGateSnapshot(): 'verified' | 'prompt' {
  return isAgeVerified() ? 'verified' : 'prompt'
}

function getAgeGateServerSnapshot(): 'server' {
  return 'server'
}

export default function AgeGateModal() {
  const pathname = usePathname()
  const isAdminRoute = Boolean(pathname?.startsWith('/admin'))
  const storeState = useSyncExternalStore(
    subscribeAgeGate,
    getAgeGateSnapshot,
    getAgeGateServerSnapshot
  )
  const [declined, setDeclined] = useState(false)

  const shouldShow = !isAdminRoute && storeState === 'prompt'

  useEffect(() => {
    if (!shouldShow) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prevOverflow
    }
  }, [shouldShow])

  if (!shouldShow) {
    return null
  }

  const handleConfirm = () => {
    persistAgeVerification()
  }

  const handleDecline = () => {
    setDeclined(true)
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="age-gate-heading"
      aria-describedby="age-gate-description"
      className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/95 backdrop-blur-xl"
    >
      <div className="relative w-full max-w-md rounded-2xl bg-[#0a0a0a] border border-[#D4AF37]/40 p-8 sm:p-10 text-center shadow-[0_0_60px_rgba(212,175,55,0.18)]">
        <div className="flex justify-center mb-6">
          <Image
            src="/logos/logo-main.png"
            alt="Reset HTX"
            width={180}
            height={90}
            className="h-14 w-auto object-contain"
            priority
          />
        </div>

        {!declined ? (
          <>
            <p className="text-[#D4AF37] text-xs font-bold uppercase tracking-[0.25em] mb-3 font-sans">
              21+ Age Verification
            </p>
            <h2
              id="age-gate-heading"
              className="font-heading text-2xl sm:text-3xl font-bold text-white uppercase tracking-tight mb-4"
            >
              Welcome to Reset HTX
            </h2>
            <p
              id="age-gate-description"
              className="text-zinc-300 text-sm sm:text-base leading-relaxed font-sans mb-8"
            >
              You must be 21 or older to enter. Are you 21+?
            </p>

            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={handleConfirm}
                className="w-full py-3.5 px-6 rounded-full bg-[#D4AF37] hover:bg-white text-black font-bold uppercase tracking-widest text-xs sm:text-sm transition-all transform hover:scale-[1.02] shadow-[0_0_20px_rgba(212,175,55,0.3)] cursor-pointer"
              >
                Yes
              </button>
              <button
                type="button"
                onClick={handleDecline}
                className="w-full py-3.5 px-6 rounded-full bg-transparent border border-white/25 hover:border-red-500/70 hover:text-white text-zinc-300 font-bold uppercase tracking-widest text-xs sm:text-sm transition-all cursor-pointer"
              >
                No
              </button>
            </div>

            <p className="text-[11px] text-zinc-500 mt-6 font-sans">
              Reset HTX (RESET BAR LLC) • 606 Dennis St Ste 200, Houston, TX 77006
            </p>
          </>
        ) : (
          <>
            <p className="text-red-400 text-xs font-bold uppercase tracking-[0.25em] mb-3 font-sans">
              21+ Venue Only
            </p>
            <h2
              id="age-gate-heading"
              className="font-heading text-2xl sm:text-3xl font-bold text-white uppercase tracking-tight mb-4"
            >
              Sorry, you must be 21+.
            </h2>
            <p
              id="age-gate-description"
              className="text-zinc-400 text-sm leading-relaxed font-sans mb-8"
            >
              Reset HTX is strictly a 21 and up venue in Midtown Houston. Guests under 21 cannot enter this website or the lounge.
            </p>

            <a
              href="https://www.google.com"
              className="inline-flex items-center justify-center w-full py-3.5 px-6 rounded-full bg-white/10 hover:bg-white text-white hover:text-black font-bold uppercase tracking-widest text-xs sm:text-sm transition-all border border-white/20"
            >
              Leave Site
            </a>
          </>
        )}
      </div>
    </div>
  )
}
