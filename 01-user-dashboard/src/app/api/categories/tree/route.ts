import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';

export const dynamic = 'force-dynamic';

// Используем правильный backend URL для Docker
const getBackendUrl = () => {
  // Проверяем, работаем ли мы внутри Docker контейнера
  // В Docker контейнере используем имя сервиса
  if (process.env.HOSTNAME || process.env.DOCKER_ENV) {
    return 'http://backend:8000';
  }
  // Для локальной разработки используем localhost
  return 'http://localhost:8000';
};

export async function GET(request: NextRequest) {
  try {
    console.log('🌳 === CATEGORIES TREE API CALLED ===')
    
    const { searchParams } = new URL(request.url);
    const shopId = searchParams.get('shop_id');
    
    console.log('🌳 Received request with shopId:', shopId)
    
    if (!shopId) {
      console.log('❌ shopId missing in request')
      return NextResponse.json(
        { error: 'shop_id parameter is required' },
        { status: 400 }
      );
    }

    const cookieStore = cookies();
    const sessionToken = cookieStore.get('session_token')?.value;
    
    // Дополнительная отладка cookies
    const allCookies = cookieStore.getAll();
    console.log('🍪 All cookies:', allCookies.map(c => ({ name: c.name, hasValue: !!c.value })));
    
    console.log('🍪 Session token present:', !!sessionToken)
    console.log('🍪 Session token length:', sessionToken?.length || 0)
    
    if (!sessionToken) {
      console.log('❌ No session token found')
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }
    
    const backendUrl = getBackendUrl();
    console.log('🌳 Categories Tree API: Using backend URL:', backendUrl);
    console.log('🌳 Requesting categories tree for shop_id:', shopId);
    
    const url = `${backendUrl}/secure/categories/tree?shop_id=${shopId}`;
    console.log('🌳 Fetching from URL:', url);
    
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${sessionToken}`,
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      console.error('❌ Backend response error:', response.status, response.statusText);
      const errorText = await response.text();
      console.error('❌ Backend error details:', errorText);
      
      return NextResponse.json(
        { error: `Backend error: ${response.status} ${response.statusText}` },
        { status: response.status }
      );
    }

    const data = await response.json();
    console.log('✅ Categories tree received:', data.length, 'root categories');
    
    return NextResponse.json(data);
    
  } catch (error) {
    console.error('❌ Categories tree API error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
} 