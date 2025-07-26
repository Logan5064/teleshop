import { NextRequest, NextResponse } from 'next/server'

export const dynamic = 'force-dynamic'

// Используем ту же логику что и в config.ts для правильного Docker networking
const getBackendUrl = () => {
  // В Docker контейнере используем имя контейнера
  if (typeof window === 'undefined' && require('fs').existsSync('/.dockerenv')) {
    return 'http://teleshop-backend:8000';
  }
  // Локальная разработка или client-side
  return process.env.NEXT_PUBLIC_SERVER_API_URL || process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';
};

export async function GET(request: NextRequest) {
  try {
    const sessionToken = request.cookies.get('session_token')?.value
    
    if (!sessionToken) {
      return NextResponse.json({ error: 'No session token' }, { status: 401 })
    }

    const backendUrl = getBackendUrl();
    console.log('🔧 Backend URL for /api/auth/me:', backendUrl);
    
    const response = await fetch(`${backendUrl}/secure/auth/me`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Cookie': `session_token=${sessionToken}`,
      },
    })

    if (!response.ok) {
      console.error(`Backend response: ${response.status} ${response.statusText}`)
      return NextResponse.json({ error: 'Failed to fetch user data' }, { status: response.status })
    }

    const userData = await response.json()
    return NextResponse.json(userData)
    
  } catch (error) {
    console.error('Error in /api/auth/me:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
} 