export default function VerificationBadge({ verified }: { verified?: boolean }){
  return verified ? (
    <span className="text-xs inline-flex items-center gap-1 px-2 py-1 rounded-full bg-green-100 border border-green-200">
      ✅ Verified
    </span>
  ) : (
    <span className="text-xs inline-flex items-center gap-1 px-2 py-1 rounded-full bg-gray-100 border border-gray-200">
      ⛔ Unverified
    </span>
  )
}
