'use client'
import { useState } from 'react'
import { z } from 'zod'

const Form = z.object({
  pickup: z.string().min(2),
  dropoff: z.string().min(2),
  date: z.string(),
  weightKg: z.coerce.number().int().positive(),
  commodity: z.string().min(2),
  notes: z.string().optional(),
})
type FormType = z.infer<typeof Form>

export default function NewRequestPage() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError(null)
    const data = Object.fromEntries(new FormData(e.currentTarget).entries())
    const parsed = Form.safeParse(data)
    if (!parsed.success) { setError('Please fill in all required fields'); return }
    setLoading(true)
    try {
      const res = await fetch('/api/requests', { method: 'POST', body: JSON.stringify(parsed.data) })
      const json = await res.json()
      if (!res.ok) throw new Error(json.error || 'Failed to create request')
      window.location.href = `/request/${json.id}`
    } catch (err:any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-2xl mx-auto card p-6">
      <h1 className="text-xl font-semibold">Post a job</h1>
      <form onSubmit={submit} className="space-y-4 mt-4">
        <div>
          <label className="label">Pickup</label>
          <input name="pickup" placeholder="Harare" className="input"/>
        </div>
        <div>
          <label className="label">Dropoff</label>
          <input name="dropoff" placeholder="Bulawayo" className="input"/>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="label">Pickup date</label>
            <input type="date" name="date" className="input"/>
          </div>
          <div>
            <label className="label">Weight (kg)</label>
            <input type="number" name="weightKg" className="input"/>
          </div>
        </div>
        <div>
          <label className="label">Commodity</label>
          <input name="commodity" placeholder="Palletised goods" className="input"/>
        </div>
        <div>
          <label className="label">Notes</label>
          <textarea name="notes" className="input" rows={3} placeholder="Reefer needed, fragile, etc."/>
        </div>
        {error && <p className="text-red-600 text-sm">{error}</p>}
        <button className="btn btn-primary" disabled={loading}>{loading ? 'Posting...' : 'Get quotes'}</button>
      </form>
    </div>
  )
}
