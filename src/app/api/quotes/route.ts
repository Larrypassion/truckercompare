import { prisma } from '@/lib/prisma'
import { NextResponse } from 'next/server'

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { requestId, companyName, totalCents, baseCents, fuelCents, etaHours, vehicleType } = body
    if (!requestId || !companyName || !totalCents) return NextResponse.json({ error: 'Missing fields' }, { status: 400 })
    const company = await prisma.company.upsert({
      where: { name: companyName },
      update: {},
      create: { name: companyName }
    })
    const quote = await prisma.quote.create({
      data: {
        requestId,
        companyId: company.id,
        totalCents: Number(totalCents),
        baseCents: Number(baseCents ?? totalCents),
        fuelCents: Number(fuelCents ?? 0),
        etaHours: Number(etaHours ?? 24),
        vehicleType: vehicleType || 'TRUCK_10T',
        status: 'PENDING'
      }
    })
    return NextResponse.json(quote)
  } catch (e:any) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}
