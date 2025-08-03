import { NextRequest, NextResponse } from 'next/server'
import { API_CONFIG } from '@/lib/config'

function getBackendUrl() {
  return API_CONFIG.BASE_URL
}

// PUT /api/constructor/designs/[id] - Update design
export async function PUT(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  try {
    const params = await context.params
    const designId = params.id
    const body = await request.json()
    
    const sessionToken = request.cookies.get('session_token')?.value
    
    if (!sessionToken) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const backendUrl = getBackendUrl()
    const response = await fetch(`${backendUrl}/secure/constructor/designs/${designId}`, {
      method: 'PUT',
      headers: {
        'Authorization': `Bearer ${sessionToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body)
    })

    if (!response.ok) {
      const errorText = await response.text()
      console.error(`Backend responded with status ${response.status}:`, errorText)
      return NextResponse.json({ error: 'Failed to update design' }, { status: response.status })
    }

    const data = await response.json()
    return NextResponse.json(data)
    
  } catch (error) {
    console.error('Error in PUT /api/constructor/designs/[id]:', error)
    return NextResponse.json({ error: 'Failed to update design' }, { status: 500 })
  }
}

// DELETE /api/constructor/designs/[id] - Delete design
export async function DELETE(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  try {
    const params = await context.params
    const designId = params.id
    
    const sessionToken = request.cookies.get('session_token')?.value
    
    if (!sessionToken) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const backendUrl = getBackendUrl()
    const response = await fetch(`${backendUrl}/secure/constructor/designs/${designId}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${sessionToken}`,
        'Content-Type': 'application/json',
      }
    })

    if (!response.ok) {
      const errorText = await response.text()
      console.error(`Backend responded with status ${response.status}:`, errorText)
      return NextResponse.json({ error: 'Failed to delete design' }, { status: response.status })
    }

    const data = await response.json()
    return NextResponse.json(data)
    
  } catch (error) {
    console.error('Error in DELETE /api/constructor/designs/[id]:', error)
    return NextResponse.json({ error: 'Failed to delete design' }, { status: 500 })
  }
} 