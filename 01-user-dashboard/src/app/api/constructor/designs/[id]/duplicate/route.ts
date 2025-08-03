import { NextRequest, NextResponse } from 'next/server'
import { API_CONFIG } from '@/lib/config'

function getBackendUrl() {
  return API_CONFIG.BASE_URL
}

// POST /api/constructor/designs/[id]/duplicate - Duplicate design
export async function POST(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  try {
    const params = await context.params
    const designId = params.id
    
    const sessionToken = request.cookies.get('session_token')?.value
    
    if (!sessionToken) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const backendUrl = getBackendUrl()
    const response = await fetch(`${backendUrl}/secure/constructor/designs/${designId}/duplicate`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${sessionToken}`,
        'Content-Type': 'application/json',
      }
    })

    if (!response.ok) {
      const errorText = await response.text()
      console.error(`Backend responded with status ${response.status}:`, errorText)
      return NextResponse.json({ error: 'Failed to duplicate design' }, { status: response.status })
    }

    const data = await response.json()
    return NextResponse.json(data)
    
  } catch (error) {
    console.error('Error in POST /api/constructor/designs/[id]/duplicate:', error)
    return NextResponse.json({ error: 'Failed to duplicate design' }, { status: 500 })
  }
} 