import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export const runtime = 'nodejs' // ensure streaming support

export async function GET(req: Request, { params }: { params: { requestId: string }}) {
  const { readable, writable } = new TransformStream()
  const writer = writable.getWriter()
  const encoder = new TextEncoder()

  async function send(event: any) {
    await writer.write(encoder.encode(`data: ${JSON.stringify(event)}\n\n`))
  }

  let lastCount = -1

  const interval = setInterval(async () => {
    try {
      const quotes = await prisma.quote.findMany({
        where: { requestId: params.requestId },
        include: { company: true },
        orderBy: { totalCents: 'asc' }
      })
      if (quotes.length !== lastCount) {
        lastCount = quotes.length
        await send({ type: 'quotes', quotes })
      }
    } catch (e) {
      await send({ type: 'error', message: (e as Error).message })
    }
  }, 3000)

  // initial push quickly
  (async () => {
    const quotes = await prisma.quote.findMany({
      where: { requestId: params.requestId },
      include: { company: true },
      orderBy: { totalCents: 'asc' }
    })
    lastCount = quotes.length
    await send({ type: 'quotes', quotes })
  })()

  const cleanup = () => {
    clearInterval(interval)
    writer.close()
  }

  // Hack: close after 5 minutes to avoid leaks; client can reconnect
  setTimeout(cleanup, 5 * 60 * 1000)

  return new Response(readable, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache, no-transform',
      'Connection': 'keep-alive',
      'X-Accel-Buffering': 'no',
      'Access-Control-Allow-Origin': '*'
    }
  })
}
