import { NextRequest, NextResponse } from 'next/server'

// Функция для получения URL webapp-bot сервиса
const getWebappBotServiceUrl = () => {
  if (process.env.NODE_ENV === 'production' || process.env.NEXT_PUBLIC_DEPLOYMENT_TARGET === 'docker') {
    return 'http://teleshop-webapp-bot:8001'
  }
  return 'http://localhost:8001'
}

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const sessionToken = request.cookies.get('session_token')?.value
    
    if (!sessionToken) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const webappBotUrl = getWebappBotServiceUrl();
    const response = await fetch(`${webappBotUrl}/bots/${params.id}/start`, {
      method: 'POST',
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
    console.error('Error in /api/secure/bots/[id]/start POST:', error)
    return NextResponse.json({ error: 'Failed to start bot' }, { status: 500 })
  }
} 