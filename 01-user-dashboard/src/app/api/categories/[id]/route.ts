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

export async function GET(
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
    console.log('🔧 Categories GET API: Using backend URL:', backendUrl);
    
    const response = await fetch(
      `${backendUrl}/secure/categories/${categoryId}`,
      {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${sessionToken}`,
          'Content-Type': 'application/json',
        },
      }
    );

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Backend error:', response.status, errorText);
      return NextResponse.json(
        { error: 'Backend error', details: errorText },
        { status: response.status }
      );
    }

    const data = await response.json();
    return NextResponse.json(data);
    
  } catch (error) {
    console.error('Categories API error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();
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
    console.log('🔧 Categories UPDATE API: Using backend URL:', backendUrl);
    console.log('Updating category:', categoryId, body);
    console.log('Session token:', sessionToken ? 'present' : 'missing');
    
    const requestBody = JSON.stringify(body);
    console.log('Request body:', requestBody);
    
    const response = await fetch(
      `${backendUrl}/secure/categories/${categoryId}`,
      {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${sessionToken}`,
          'Content-Type': 'application/json',
        },
        body: requestBody,
      }
    );

    if (!response.ok) {
      const errorText = await response.text();
      console.error('🚨 Backend error:', response.status, response.statusText);
      console.error('🚨 Error details:', errorText);
      console.error('🚨 Request URL:', `${backendUrl}/secure/categories/${categoryId}`);
      return NextResponse.json(
        { error: 'Backend error', details: errorText, status: response.status },
        { status: response.status }
      );
    }

    const data = await response.json();
    return NextResponse.json(data);
    
  } catch (error) {
    console.error('Categories API error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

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
    
    console.log('🔧 Categories DELETE API: Using backend URL:', getBackendUrl());
    
    const backendUrl = getBackendUrl();
    const response = await fetch(`${backendUrl}/secure/categories/${categoryId}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${sessionToken}`,
      },
    });

    if (!response.ok) {
      const errorData = await response.text();
      console.error('Backend error:', response.status, errorData);
      return NextResponse.json(
        { error: 'Failed to delete category' },
        { status: response.status }
      );
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error('Categories API error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
} 