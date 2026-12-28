import { useParams, Link } from 'react-router-dom'

export function BoardingDetailsPage() {
  const { id } = useParams()

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        to="/"
        className="text-sm font-medium text-[#0a1f44] hover:underline"
      >
        ← Back to home
      </Link>

      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-bold text-slate-900">
          Boarding House Details
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Viewing boarding ID: <span className="font-semibold">{id}</span>
        </p>
      </div>
    </div>
  )
}