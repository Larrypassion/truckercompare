import { prisma } from '@/lib/prisma'
import { NextResponse } from 'next/server'

export async function POST(_: Request, { params }: { params: { id: string }}) {
  try {
    const quote = await prisma.quote.update({ where: { id: params.id }, data: { status: 'ACCEPTED' } })
    const booking = await prisma.booking.create({ data: { quoteId: quote.id, status: 'CONFIRMED' } })
    return NextResponse.json({ bookingId: booking.id })
  } catch (e:any) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}
