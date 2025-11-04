async function getMatches(){
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || ''}/api/jobs/matches`, { cache: 'no-store' })
  if (!res.ok) return []
  return res.json()
}

export default async function CarrierMatches(){
  const matches = await getMatches()
  return (
    <div className="space-y-6">
      <div className="card p-6">
        <h1 className="text-xl font-semibold">Available jobs</h1>
        <p className="text-sm text-gray-600">See open requests and submit your best quote.</p>
      </div>
      <div className="card p-0 overflow-hidden">
        <table className="table">
          <thead>
            <tr className="text-left">
              <th className="th">Lane</th>
              <th className="th">Weight</th>
              <th className="th">Commodity</th>
              <th className="th">Quotes</th>
              <th className="th"></th>
            </tr>
          </thead>
          <tbody>
            {matches.length ? matches.map((m:any)=>(
              <tr key={m.id}>
                <td className="td">{m.pickup} → {m.dropoff}</td>
                <td className="td">{m.weightKg}kg</td>
                <td className="td">{m.commodity}</td>
                <td className="td">{m.quotesCount}</td>
                <td className="td">
                  <a className="btn btn-primary" href={`/carrier/quote/new?requestId=${m.id}`}>Quote</a>
                </td>
              </tr>
            )) : <tr><td className="td" colSpan={5}>No open jobs yet.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  )
}
