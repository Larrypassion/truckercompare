import QuotesTable from '@/components/QuotesTable'

async function getData(id:string){
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || ''}/api/requests/${id}`, { cache: 'no-store' })
  if (!res.ok) return null
  return res.json()
}

export default async function RequestDetail({ params }: { params: { id: string }}) {
  const data = await getData(params.id)
  if (!data) return <div className="card p-6">Request not found.</div>
  return (
    <div className="space-y-6">
      <div className="card p-6">
        <h1 className="text-xl font-semibold">Request #{data.id.slice(0,8)}</h1>
        <p className="text-gray-600 text-sm mt-1">{data.pickup} → {data.dropoff} · {data.weightKg}kg · {data.commodity}</p>
        <div className="mt-4 flex gap-3">
          <a href="/request/new" className="btn">Post another</a>
          <a href={`/carrier/quote/new?requestId=${data.id}`} className="btn">Invite a carrier</a>
        </div>
      </div>
      <div className="card p-0 overflow-hidden">
        <QuotesTable quotes={data.quotes || []} requestId={data.id}/>
      </div>
    </div>
  )
}
