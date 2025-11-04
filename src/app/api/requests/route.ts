import { prisma } from '@/lib/prisma'
import { NextResponse } from 'next/server'

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { pickup, dropoff, date, weightKg, commodity, notes } = body
    if (!pickup || !dropoff || !weightKg || !commodity) {
      return NextResponse.json({ error: 'Missing fields' }, { status: 400 })
    }
    const request = await prisma.serviceRequest.create({
      data: {
        pickupAfter: new Date(date || Date.now()),
        pickup: { create: { label: pickup, lat: 0, lng: 0 } },
        dropoff: { create: { label: dropoff, lat: 0, lng: 0 } },
        requester: { create: { phone: `+000${Math.random()}`, name: 'Guest' } },
        weightKg: Number(weightKg),
        commodity,
        specialReq: notes ?? null,
        expiresAt: new Date(Date.now() + 1000*60*60*24),
        currency: 'USD'
      },
      include: { pickup: true, dropoff: true }
    })
    return NextResponse.json({ id: request.id })
  } catch (e:any) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}
