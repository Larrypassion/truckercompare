'use client'
import { useEffect, useMemo, useRef, useState } from 'react'
import QuoteRow from './QuoteRow'

type Quote = {
  id: string
  etaHours: number
  totalCents: number
  vehicleType: string
  baseCents: number
  fuelCents: number
  company?: { name: string, ratingAvg?: number, ratingCount?: number, verified?: boolean }
}

export default function QuotesTable({ quotes, requestId }: { quotes: Quote[]; requestId: string }){
  const [liveQuotes, setLiveQuotes] = useState<Quote[]>(quotes || [])
  const [sort, setSort] = useState<'price'|'eta'|'company'>('price')
  const [vehicle, setVehicle] = useState<string>('ALL')
  const esRef = useRef<EventSource | null>(null)

  useEffect(()=>{
    // subscribe to SSE
    try {
      const es = new EventSource(`/api/realtime/quotes/${requestId}`)
      es.onmessage = (ev) => {
        try {
          const data = JSON.parse(ev.data)
          if (data?.type === 'quotes') setLiveQuotes(data.quotes)
        } catch {}
      }
      es.onerror = () => { /* keep silent; browser will reconnect */ }
      esRef.current = es
      return () => { es.close() }
    } catch {}
  }, [requestId])

  const filtered = useMemo(()=>{
    let q = [...liveQuotes]
    if (vehicle !== 'ALL') q = q.filter(x => x.vehicleType === vehicle)
    if (sort === 'price') q.sort((a,b)=>a.totalCents - b.totalCents)
    if (sort === 'eta') q.sort((a,b)=>a.etaHours - b.etaHours)
    if (sort === 'company') q.sort((a,b)=> (a.company?.name||'').localeCompare(b.company?.name||''))
    return q
  }, [liveQuotes, sort, vehicle])

  const vehicles = ['ALL', ...Array.from(new Set(liveQuotes.map(q=>q.vehicleType)))]

  return (
    <div>
      <div className="flex items-center gap-3 p-4 border-b">
        <label className="text-sm">Sort</label>
        <select className="input max-w-[160px]" value={sort} onChange={e=>setSort(e.target.value as any)}>
          <option value="price">Total price</option>
          <option value="eta">ETA</option>
          <option value="company">Company</option>
        </select>
        <label className="text-sm ml-4">Vehicle</label>
        <select className="input max-w-[180px]" value={vehicle} onChange={e=>setVehicle(e.target.value)}>
          {vehicles.map(v=> <option key={v} value={v}>{v}</option>)}
        </select>
        <span className="text-xs text-gray-500 ml-auto">{filtered.length} of {liveQuotes.length} shown</span>
      </div>
      <div className="overflow-x-auto">
        <table className="table">
          <thead><tr className="text-left">
            <th className="th">Carrier</th>
            <th className="th">Vehicle</th>
            <th className="th">ETA</th>
            <th className="th">Total</th>
            <th className="th">Breakdown</th>
            <th className="th"></th>
          </tr></thead>
          <tbody>
            {filtered.length ? filtered.map(q=> <QuoteRow key={q.id} quote={q}/>) :
              <tr><td className="td" colSpan={6}>No quotes match filters.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  )
}
