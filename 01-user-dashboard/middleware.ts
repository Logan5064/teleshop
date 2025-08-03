import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export const runtime = 'nodejs'

// Защищенные маршруты, требующие авторизации
const protectedRoutes = [
  '/dashboard', 
  '/bots',
  '/shops',
  '/products',
  '/orders',
  '/design-showcase',
  '/blocks-library',
  '/analytics',
  '/users',
  '/categories',
  '/profile',
  '/settings',
  '/constructor'
]

// Публичные маршруты, доступные без авторизации
const publicRoutes = [
  '/',  // теперь лендинг
  '/login',
  '/auth'
]

export function middleware(request: NextRequest) {
  try {
    const { pathname } = request.nextUrl
    
    // Явно пропускаем API маршруты
    if (pathname.startsWith('/api/')) {
      return NextResponse.next()
    }
    
    // Проверяем, является ли маршрут защищенным
    const isProtectedRoute = protectedRoutes.some(route => pathname.startsWith(route))
    
    // Редирект с /constructor/page на /constructor
    if (pathname === '/constructor/page') {
      return NextResponse.redirect(new URL('/constructor', request.url))
    }
    
    // Проверяем наличие токенов
    const sessionToken = request.cookies.get('session_token')?.value
    const adminToken = request.cookies.get('admin_token')?.value
    
    const isAuthenticated = !!sessionToken
    const isAdminAuthenticated = !!adminToken
    const isPublicRoute = publicRoutes.includes(pathname)
    const isAdminRoute = pathname.startsWith('/admin')
    
    // Проверка доступа к админским маршрутам
    if (isAdminRoute) {
      if (!isAdminAuthenticated) {
        const loginUrl = new URL('/login', request.url)
        loginUrl.searchParams.set('redirect', pathname)
        loginUrl.searchParams.set('admin', 'true')
        return NextResponse.redirect(loginUrl)
      }
      return NextResponse.next()
    }
    
    // Если обычный пользователь авторизован и заходит на login - редирект на дашборд  
    if (isAuthenticated && pathname === '/login' && !isAdminAuthenticated) {
      return NextResponse.redirect(new URL('/dashboard', request.url))
    }
    
    // Если админ авторизован и заходит на login - редирект в админку
    if (isAdminAuthenticated && pathname === '/login') {
      return NextResponse.redirect(new URL('/admin', request.url))
    }
    
    // Если пользователь не авторизован и пытается попасть на защищенный маршрут - редирект на логин
    if (!isAuthenticated && isProtectedRoute) {
      const loginUrl = new URL('/login', request.url)
      loginUrl.searchParams.set('redirect', pathname)
      return NextResponse.redirect(loginUrl)
    }
    
    return NextResponse.next()
  } catch (error) {
    // В случае ошибки просто пропускаем
    return NextResponse.next()
  }
}

export const config = {
  matcher: [
    '/((?!api/|_next/static|_next/image|favicon.ico).*)',
  ]
} 