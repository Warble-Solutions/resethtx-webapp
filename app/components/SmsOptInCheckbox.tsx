'use client'

import Link from 'next/link'

interface SmsOptInCheckboxProps {
  id: string
  checked: boolean
  onChange: (checked: boolean) => void
  name?: string
  className?: string
}

export default function SmsOptInCheckbox({
  id,
  checked,
  onChange,
  name = 'smsOptIn',
  className = '',
}: SmsOptInCheckboxProps) {
  return (
    <div className={`flex items-start gap-3 ${className}`}>
      <input
        id={id}
        name={name}
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="mt-0.5 h-4 w-4 shrink-0 rounded border border-zinc-600 bg-zinc-900 accent-[#D4AF37] cursor-pointer"
      />
      <label
        htmlFor={id}
        className="text-xs text-slate-400 leading-relaxed cursor-pointer select-none"
      >
        Yes, text me about my inquiry or booking from Reset HTX. Message frequency varies. Msg &amp; data rates may apply. Reply HELP for help, STOP to opt out. Consent is not a condition of purchase. See our{' '}
        <Link
          href="/privacy"
          className="text-[#D4AF37] underline hover:text-white transition-colors"
        >
          Privacy Policy
        </Link>{' '}
        and{' '}
        <Link
          href="/terms"
          className="text-[#D4AF37] underline hover:text-white transition-colors"
        >
          Terms
        </Link>
        .
      </label>
    </div>
  )
}
