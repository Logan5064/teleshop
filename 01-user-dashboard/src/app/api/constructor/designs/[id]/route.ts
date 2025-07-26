import { NextRequest, NextResponse } from 'next/server'
import { API_CONFIG } from '@/lib/config'

function getBackendUrl() {
  return API_CONFIG.BASE_URL
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const sessionToken = request.cookies.get('session_token')?.value
    
    if (!sessionToken) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { id } = params
    
    const backendUrl = getBackendUrl();
    const response = await fetch(`${backendUrl}/secure/constructor/designs/${id}`, {
      method: 'PUT',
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
    console.error('Error in PUT /api/constructor/designs/[id]:', error)
    return NextResponse.json({ error: 'Failed to update design' }, { status: 500 })
  }
} 