import { useEffect, useState } from 'react'
import { api } from '../lib/api'
import TemplateCard from '../components/TemplateCard'

export default function FavoritesPage() {
  const [favorites, setFavorites] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchFavorites = async () => {
      try {
        const res = await api.get('/favorites')
        setFavorites(res.data)
      } catch (err) {
        const message =
          err.response?.data?.message ||
          err.response?.data?.error ||
          'Unable to load favorites. Please try again.'
        setError(message)
      } finally {
        setLoading(false)
      }
    }

    fetchFavorites()
  }, [])

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-semibold text-slate-900">My favorites</h1>
        <p className="text-sm text-slate-600">
          Templates you&apos;ve starred show up here for quick access.
        </p>
      </div>

      {error && (
        <div className="rounded-md border border-red-100 bg-red-50 px-3 py-2 text-xs text-red-700">
          {error}
        </div>
      )}

      {loading ? (
        <div className="flex min-h-[40vh] items-center justify-center text-sm text-slate-500">
          Loading favorites...
        </div>
      ) : favorites.length === 0 ? (
        <div className="flex min-h-[40vh] flex-col items-center justify-center gap-2 text-center text-sm text-slate-500">
          <p>You haven&apos;t favorited any templates yet.</p>
          <p className="text-xs text-slate-400">
            Browse the gallery and tap &ldquo;Add to favorites&rdquo; on templates you like.
          </p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {favorites.map((fav) => (
            <TemplateCard
              key={fav.id}
              template={fav}
              isFavorite
              disabled
              onToggleFavorite={() => {}}
            />
          ))}
        </div>
      )}
    </div>
  )
}

