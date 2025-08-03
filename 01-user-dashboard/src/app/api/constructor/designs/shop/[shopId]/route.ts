import { NextRequest, NextResponse } from 'next/server'
import { API_CONFIG } from '@/lib/config'

function getBackendUrl() {
  return API_CONFIG.BASE_URL
}

// GET /api/constructor/designs/shop/[shopId] - Get designs for specific shop
export async function GET(request: NextRequest, context: { params: Promise<{ shopId: string }> }) {
  try {
    const params = await context.params
    const shopId = params.shopId
    
    const sessionToken = request.cookies.get('session_token')?.value
    
    if (!sessionToken) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const backendUrl = getBackendUrl()
    console.log('🔍 DEBUG: Fetching designs from:', `${backendUrl}/secure/constructor/designs/shop/${shopId}`)
    const response = await fetch(`${backendUrl}/secure/constructor/designs/shop/${shopId}`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${sessionToken}`,
        'Content-Type': 'application/json',
      }
    })

    if (!response.ok) {
      const errorText = await response.text()
      console.error(`Backend responded with status ${response.status}:`, errorText)
      return NextResponse.json({ error: 'Failed to fetch shop designs' }, { status: response.status })
    }

    const data = await response.json()
    return NextResponse.json(data)
    
  } catch (error) {
    console.error('Error in GET /api/constructor/designs/shop/[shopId]:', error)
    return NextResponse.json({ error: 'Failed to fetch shop designs' }, { status: 500 })
  }
} 