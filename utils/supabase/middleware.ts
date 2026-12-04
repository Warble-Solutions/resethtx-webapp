import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({
    request,
  })

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) =>
            request.cookies.set(name, value)
          )
          supabaseResponse = NextResponse.next({
            request,
          })
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          )
        },
      },
    }
  )

  // IMPORTANT: This refreshes the session if it's expired
  const {
    data: { user },
  } = await supabase.auth.getUser()

  // PROTECTED ROUTES LOGIC
  // If user is NOT logged in and tries to access /admin pages
  if (request.nextUrl.pathname.startsWith('/admin') && !user) {
     // Allow access to login and forgot-password pages
     if (
       request.nextUrl.pathname.includes('/login') ||
       request.nextUrl.pathname.includes('/forgot-password')
     ) {
         return supabaseResponse
     }
     // Redirect everyone else to login
     const url = request.nextUrl.clone()
     url.pathname = '/admin/login'
     return NextResponse.redirect(url)
  }

  // If user IS logged in and tries to access /admin or /admin/login
  if (user && (request.nextUrl.pathname === '/admin' || request.nextUrl.pathname === '/admin/login')) {
     const url = request.nextUrl.clone()
     url.pathname = '/admin/dashboard'
     return NextResponse.redirect(url)
  }

  return supabaseResponse
}