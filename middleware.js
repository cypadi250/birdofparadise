import { NextResponse } from 'next/server'
import { verifyToken } from './lib/auth'

export function middleware(request) {
  const token = request.cookies.get('token')?.value

  // Protected routes that require authentication
  const protectedPaths = ['/dashboard', '/my-bookings', '/profile']
  
  // Check if the current path is protected
  const isProtectedPath = protectedPaths.some(path => 
    request.nextUrl.pathname.startsWith(path)
  )

  // If accessing a protected route without a token, redirect to login
  if (isProtectedPath && !token) {
    return NextResponse.redirect(new URL('/login', request.url))
  }

  // If accessing a protected route, verify the token
  if (isProtectedPath && token) {
    const decoded = verifyToken(token)
    
    // If token is invalid or expired, redirect to login
    if (!decoded) {
      const response = NextResponse.redirect(new URL('/login', request.url))
      response.cookies.delete('token')
      return response
    }
  }

  // If logged in and trying to access login/register, redirect to dashboard
  if (token && (request.nextUrl.pathname === '/login' || request.nextUrl.pathname === '/register')) {
    const decoded = verifyToken(token)
    if (decoded) {
      return NextResponse.redirect(new URL('/dashboard', request.url))
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    '/dashboard/:path*',
    '/my-bookings/:path*',
    '/profile/:path*',
    '/login',
    '/register',
  ],
}