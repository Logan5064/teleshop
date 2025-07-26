import { NextRequest, NextResponse } from 'next/server'
import { API_CONFIG } from '@/lib/config'

function getBackendUrl() {
  return API_CONFIG.BASE_URL
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const shopId = searchParams.get('shop_id')
    
    if (!shopId) {
      return NextResponse.json({ error: 'shop_id is required' }, { status: 400 })
    }

    const sessionToken = request.cookies.get('session_token')?.value
    
    if (!sessionToken) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const backendUrl = getBackendUrl();
    const response = await fetch(`${backendUrl}/secure/constructor/designs?shop_id=${shopId}`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${sessionToken}`,
        'Content-Type': 'application/json',
      },
    })

    if (!response.ok) {
      throw new Error(`Backend responded with status ${response.status}`)
    }

    const data = await response.json()
    return NextResponse.json(data)
    
  } catch (error) {
    console.error('Error in /api/constructor/designs:', error)
    return NextResponse.json({ error: 'Failed to fetch designs' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const sessionToken = request.cookies.get('session_token')?.value
    
    if (!sessionToken) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    
    const backendUrl = getBackendUrl();
    const response = await fetch(`${backendUrl}/secure/constructor/designs`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${sessionToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    })

    if (!response.ok) {
      throw new Error(`Backend responded with status ${response.status}`)
    }

    const data = await response.json()
    return NextResponse.json(data)
    
  } catch (error) {
    console.error('Error in POST /api/constructor/designs:', error)
    return NextResponse.json({ error: 'Failed to create design' }, { status: 500 })
  }
} 
