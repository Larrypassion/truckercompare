'use client'
import RatingStars from './RatingStars'
import VerificationBadge from './VerificationBadge'

export default function QuoteRow({ quote }: { quote: any }) {
  async function accept() {
    const res = await fetch(`/api/quotes/${quote.id}/accept`, { method: 'POST' })
    const json = await res.json()
    if (res.ok) alert('Booked!'); else alert(json.error || 'Failed')
  }
  return (
    <tr>
      <td className="td">
        <div className="flex flex-col gap-1">
          <span className="font-medium">{quote.company?.name || 'Carrier'}</span>
          <div className="flex items-center gap-2">
            <RatingStars value={quote.company?.ratingAvg || 0} count={quote.company?.ratingCount || 0} />
            <VerificationBadge verified={quote.company?.verified} />
          </div>
        </div>
      </td>
      <td className="td">{quote.vehicleType || 'TRUCK'}</td>
      <td className="td">{quote.etaHours}h</td>
      <td className="td font-medium">${(quote.totalCents/100).toFixed(2)}</td>
      <td className="td text-xs text-gray-600">Base ${(quote.baseCents/100).toFixed(2)} • Fuel ${(quote.fuelCents/100).toFixed(2)}</td>
      <td className="td"><button className="btn btn-primary" onClick={accept}>Select</button></td>
    </tr>
  )
}
