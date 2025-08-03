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
    console.log('🔧 API route /api/user/me called');
    const sessionToken = request.cookies.get('session_token')?.value
    console.log('🔧 Session token:', sessionToken ? `${sessionToken.substring(0, 10)}...` : 'NONE');
    
    if (!sessionToken) {
      console.log('❌ No session token found');
      return NextResponse.json({ error: 'No session token' }, { status: 401 })
    }

    const backendUrl = getBackendUrl();
    console.log('🔧 Backend URL for /api/user/me:', backendUrl);
    
    console.log('🔧 Making request to:', `${backendUrl}/secure/auth/me`);
    const response = await fetch(`${backendUrl}/secure/auth/me`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Cookie': `session_token=${sessionToken}`,
      },
    })

    console.log('🔧 Backend response status:', response.status);
    if (!response.ok) {
      const errorText = await response.text();
      console.error(`❌ Backend response: ${response.status} ${response.statusText}`, errorText);
      return NextResponse.json({ error: 'Failed to fetch user data' }, { status: response.status })
    }

    const userData = await response.json()
    console.log('✅ User data received:', userData);
    return NextResponse.json(userData)
    
  } catch (error) {
    console.error('Error in /api/user/me:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
} 