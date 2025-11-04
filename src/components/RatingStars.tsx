export default function RatingStars({ value, count }: { value?: number, count?: number }){
  const v = Math.max(0, Math.min(5, Math.round((value || 0) * 2) / 2))
  const stars = [1,2,3,4,5].map(i => (i <= v ? '★' : (i - 0.5 === v ? '☆' : '☆')))
  return (
    <span title={`${value?.toFixed?.(1) || '0.0'} (${count||0})`} className="text-yellow-500/90 select-none">
      {stars.join(' ')} <span className="text-xs text-gray-600 align-middle">({count||0})</span>
    </span>
  )
}
