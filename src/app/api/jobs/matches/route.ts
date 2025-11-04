import { prisma } from '@/lib/prisma'
import { NextResponse } from 'next/server'

export async function GET() {
  try {
    const items = await prisma.serviceRequest.findMany({
      where: { status: 'OPEN' },
      orderBy: { createdAt: 'desc' },
      take: 50,
      include: {
        pickup: true,
        dropoff: true,
        quotes: { select: { id: true } }
      }
    })
    const data = items.map(i => ({
      id: i.id,
      pickup: i.pickup?.label,
      dropoff: i.dropoff?.label,
      weightKg: i.weightKg,
      commodity: i.commodity,
      createdAt: i.createdAt,
      quotesCount: i.quotes.length
    }))
    return NextResponse.json(data)
  } catch (e:any) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}
