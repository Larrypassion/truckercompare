'use client'
import { useSearchParams } from 'next/navigation'
import { useState } from 'react'

export default function NewQuote(){
  const sp = useSearchParams()
  const requestId = sp.get('requestId') || ''
  const [loading, setLoading] = useState(false)
  const [msg, setMsg] = useState<string|null>(null)
  const [err, setErr] = useState<string|null>(null)

  async function submit(e: React.FormEvent<HTMLFormElement>){
    e.preventDefault()
    setMsg(null); setErr(null); setLoading(true)
    const form = new FormData(e.currentTarget)
    const payload = Object.fromEntries(form.entries())
    try {
      const res = await fetch('/api/quotes', { method: 'POST', body: JSON.stringify(payload) })
      const json = await res.json()
      if (!res.ok) throw new Error(json.error || 'Failed')
      setMsg('Quote submitted!')
    } catch (e:any) {
      setErr(e.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-xl mx-auto card p-6">
      <h1 className="text-xl font-semibold">Submit a quote</h1>
      <form onSubmit={submit} className="space-y-4 mt-4">
        <input type="hidden" name="requestId" defaultValue={requestId}/>
        <div>
          <label className="label">Company name</label>
          <input className="input" name="companyName" placeholder="Your Transport Co." required/>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="label">Total (cents)</label>
            <input className="input" name="totalCents" type="number" required/>
          </div>
          <div>
            <label className="label">Base (cents)</label>
            <input className="input" name="baseCents" type="number"/>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="label">Fuel (cents)</label>
            <input className="input" name="fuelCents" type="number" defaultValue={0}/>
          </div>
          <div>
            <label className="label">ETA (hours)</label>
            <input className="input" name="etaHours" type="number" defaultValue={24}/>
          </div>
        </div>
        <div>
          <label className="label">Vehicle type</label>
          <select name="vehicleType" className="input">
            <option value="TRUCK_5T">TRUCK_5T</option>
            <option value="TRUCK_10T">TRUCK_10T</option>
            <option value="FLATBED">FLATBED</option>
            <option value="REEFER">REEFER</option>
            <option value="LOWBED">LOWBED</option>
          </select>
        </div>
        {err && <p className="text-red-600 text-sm">{err}</p>}
        {msg && <p className="text-green-700 text-sm">{msg}</p>}
        <button className="btn btn-primary" disabled={loading}>{loading ? 'Submitting...' : 'Submit quote'}</button>
      </form>
    </div>
  )
}
