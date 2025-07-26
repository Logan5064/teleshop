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

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const cookieStore = cookies();
    const sessionToken = cookieStore.get('session_token')?.value;
    const categoryId = params.id;
    
    if (!sessionToken) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }
    
    const backendUrl = getBackendUrl();
    console.log('🔧 Categories IMAGE DELETE API: Using backend URL:', backendUrl);
    
    const response = await fetch(
      `${backendUrl}/secure/categories/${categoryId}/image`,
      {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${sessionToken}`,
          'Content-Type': 'application/json',
        },
      }
    );

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Image delete backend error:', response.status, errorText);
      return NextResponse.json(
        { error: 'Backend error', details: errorText },
        { status: response.status }
      );
    }

    const data = await response.json();
    return NextResponse.json(data);
    
  } catch (error) {
    console.error('Image delete API error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
} 