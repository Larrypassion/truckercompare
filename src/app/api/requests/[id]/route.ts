import { prisma } from '@/lib/prisma'
import { NextResponse } from 'next/server'

export async function GET(_: Request, { params }: { params: { id: string }}) {
  try {
    const reqData = await prisma.serviceRequest.findUnique({
      where: { id: params.id },
      include: {
        quotes: { include: { company: true } },
        pickup: true,
        dropoff: true
      }
    })
    if (!reqData) return NextResponse.json({ error: 'Not found' }, { status: 404 })
    return NextResponse.json({
      id: reqData.id,
      pickup: reqData.pickup?.label,
      dropoff: reqData.dropoff?.label,
      weightKg: reqData.weightKg,
      commodity: reqData.commodity,
      quotes: reqData.quotes
    })
  } catch (e:any) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}
