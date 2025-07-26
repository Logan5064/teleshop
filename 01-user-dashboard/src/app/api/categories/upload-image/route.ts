import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';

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

export async function POST(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const categoryId = searchParams.get('category_id');
    
    if (!categoryId) {
      return NextResponse.json(
        { error: 'category_id parameter is required' },
        { status: 400 }
      );
    }

    const cookieStore = cookies();
    const sessionToken = cookieStore.get('session_token')?.value;
    
    if (!sessionToken) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }
    
    const backendUrl = getBackendUrl();
    console.log('🔧 Categories UPLOAD API: Using backend URL:', backendUrl);
    
    const formData = await request.formData();
    
    const response = await fetch(
      `${backendUrl}/secure/categories/upload-image?category_id=${categoryId}`,
      {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${sessionToken}`,
        },
        body: formData,
      }
    );

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Image upload backend error:', response.status, errorText);
      return NextResponse.json(
        { error: 'Backend error', details: errorText },
        { status: response.status }
      );
    }

    const data = await response.json();
    return NextResponse.json(data);
    
  } catch (error) {
    console.error('Image upload API error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
} 