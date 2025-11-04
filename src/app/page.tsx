import Link from 'next/link'

export default function Page() {
  return (
    <div className="space-y-8">
      <section className="card p-8">
        <h1 className="text-2xl font-semibold">Find the best transport deal</h1>
        <p className="text-gray-600 mt-2">Post your haulage job once and get comparable quotes from vetted carriers.</p>
        <div className="mt-6">
          <Link href="/request/new" className="btn btn-primary">Post a job</Link>
        </div>
      </section>
      <section className="grid md:grid-cols-3 gap-4">
        {['Instant multi-quotes','Trust & safety','Live tracking'].map((t,i)=>(
          <div key={i} className="card p-6">
            <h3 className="font-medium">{t}</h3>
            <p className="text-sm text-gray-600 mt-1">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
          </div>
        ))}
      </section>
    </div>
  )
}
