import { prisma } from '@/lib/prisma'
import { NextResponse } from 'next/server'

export async function GET(_: Request, { params }: { params: { id: string }}) {
  try {
    const quotes = await prisma.quote.findMany({
      where: { requestId: params.id },
      include: { company: true },
      orderBy: { totalCents: 'asc' }
    })
    return NextResponse.json(quotes)
  } catch (e:any) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}
