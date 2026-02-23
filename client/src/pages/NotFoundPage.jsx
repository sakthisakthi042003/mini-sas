import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <div className="mx-auto max-w-md text-center">
      <p className="text-xs font-semibold uppercase tracking-wide text-indigo-600">404</p>
      <h1 className="mt-2 text-xl font-semibold text-slate-900">Page not found</h1>
      <p className="mt-2 text-sm text-slate-600">
        The page you&apos;re looking for doesn&apos;t exist. You might have followed an outdated
        link.
      </p>
      <div className="mt-4 flex justify-center gap-3 text-sm">
        <Link
          to="/templates"
          className="rounded-lg bg-slate-900 px-3 py-2 font-medium text-white hover:bg-slate-800"
        >
          Back to templates
        </Link>
      </div>
    </div>
  )
}

