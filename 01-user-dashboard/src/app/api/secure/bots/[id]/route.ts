import { NextRequest, NextResponse } from 'next/server'

// Функция для получения URL webapp-bot сервиса  
const getWebappBotServiceUrl = () => {
  if (process.env.NODE_ENV === 'production' || process.env.NEXT_PUBLIC_DEPLOYMENT_TARGET === 'docker') {
    return 'http://teleshop-webapp-bot:8001'
  }
  return 'http://localhost:8001'
}

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const sessionToken = request.cookies.get('session_token')?.value
    
    if (!sessionToken) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const webappBotUrl = getWebappBotServiceUrl();
    const response = await fetch(`${webappBotUrl}/bots/${params.id}`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${sessionToken}`,
        'Content-Type': 'application/json',
      },
    })

    if (!response.ok) {
      if (response.status === 404) {
        return NextResponse.json({ error: 'Bot not found' }, { status: 404 })
      }
      throw new Error(`WebApp-Bot Service responded with status ${response.status}`)
    }

    const data = await response.json()
    return NextResponse.json(data)
    
  } catch (error) {
    console.error('Error in /api/secure/bots/[id] GET:', error)
    return NextResponse.json({ error: 'Failed to fetch bot' }, { status: 500 })
  }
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
    const webappBotUrl = getWebappBotServiceUrl();
    
    const response = await fetch(`${webappBotUrl}/bots/${params.id}`, {
      method: 'PUT',
      headers: {
        'Authorization': `Bearer ${sessionToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body)
    })

    if (!response.ok) {
      if (response.status === 404) {
        return NextResponse.json({ error: 'Bot not found' }, { status: 404 })
      }
      throw new Error(`WebApp-Bot Service responded with status ${response.status}`)
    }

    const data = await response.json()
    return NextResponse.json(data)
    
  } catch (error) {
    console.error('Error in /api/secure/bots/[id] PUT:', error)
    return NextResponse.json({ error: 'Failed to update bot' }, { status: 500 })
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const sessionToken = request.cookies.get('session_token')?.value
    
    if (!sessionToken) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const webappBotUrl = getWebappBotServiceUrl();
    const response = await fetch(`${webappBotUrl}/bots/${params.id}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${sessionToken}`,
        'Content-Type': 'application/json',
      },
    })

    if (!response.ok) {
      if (response.status === 404) {
        return NextResponse.json({ error: 'Bot not found' }, { status: 404 })
      }
      throw new Error(`WebApp-Bot Service responded with status ${response.status}`)
    }

    return NextResponse.json({ success: true })
    
  } catch (error) {
    console.error('Error in /api/secure/bots/[id] DELETE:', error)
    return NextResponse.json({ error: 'Failed to delete bot' }, { status: 500 })
  }
} 