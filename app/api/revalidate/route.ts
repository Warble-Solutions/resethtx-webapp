import crypto from 'crypto'
import { revalidatePath } from 'next/cache'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  const secret = process.env.REVALIDATE_SECRET
  const provided = req.headers.get('x-revalidate-secret')

  if (!secret || !provided) {
    return NextResponse.json({ ok: false }, { status: 401 })
  }

  const secretBuf = Buffer.from(secret, 'utf8')
  const providedBuf = Buffer.from(provided, 'utf8')

  if (
    secretBuf.length !== providedBuf.length ||
    !crypto.timingSafeEqual(secretBuf, providedBuf)
  ) {
    return NextResponse.json({ ok: false }, { status: 401 })
  }

  revalidatePath('/')
  revalidatePath('/events')
  revalidatePath('/events/[id]', 'page')
  revalidatePath('/menu')
  revalidatePath('/gallery')
  revalidatePath('/reset-booking')

  return NextResponse.json({ ok: true })
}
