import { useEffect, useMemo, useState } from 'react'
import { api } from '../lib/api'
import { useAuth } from '../contexts/AuthContext'
import TemplateCard from '../components/TemplateCard'

export default function TemplatesPage() {
  const { isAuthenticated } = useAuth()
  const [templates, setTemplates] = useState([])
  const [favorites, setFavorites] = useState([])
  const [search, setSearch] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [favoriteSubmittingId, setFavoriteSubmittingId] = useState(null)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [templatesRes, favoritesRes] = await Promise.all([
          api.get('/templates'),
          isAuthenticated ? api.get('/favorites') : Promise.resolve({ data: [] }),
        ])
        setTemplates(templatesRes.data)
        setFavorites(favoritesRes.data)
      } catch (err) {
        const message =
          err.response?.data?.message ||
          err.response?.data?.error ||
          'Unable to load templates. Please try again.'
        setError(message)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [isAuthenticated])

  const favoriteIds = useMemo(
    () => new Set(favorites.map((f) => f.template_id || f.id)),
    [favorites],
  )

  const categories = useMemo(() => {
    const unique = new Set(templates.map((t) => t.category).filter(Boolean))
    return ['all', ...Array.from(unique)]
  }, [templates])

  const filteredTemplates = useMemo(
    () =>
      templates.filter((t) => {
        const matchesSearch =
          !search ||
          t.name.toLowerCase().includes(search.toLowerCase()) ||
          t.description.toLowerCase().includes(search.toLowerCase())
        const matchesCategory = categoryFilter === 'all' || t.category === categoryFilter
        return matchesSearch && matchesCategory
      }),
    [templates, search, categoryFilter],
  )

  const handleToggleFavorite = async (template) => {
    if (!isAuthenticated) {
      setError('Please log in to add favorites.')
      return
    }

    setError('')
    setFavoriteSubmittingId(template.id)
    try {
      await api.post(`/favorites/${template.id}`)
      const res = await api.get('/favorites')
      setFavorites(res.data)
    } catch (err) {
      const message =
        err.response?.data?.message ||
        err.response?.data?.error ||
        'Unable to update favorites. Please try again.'
      setError(message)
    } finally {
      setFavoriteSubmittingId(null)
    }
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-xl font-semibold text-slate-900">Template gallery</h1>
          <p className="text-sm text-slate-600">
            Browse ready-made SaaS landing pages and dashboards.
          </p>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search templates..."
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm shadow-sm outline-none ring-indigo-100 focus:border-indigo-500 focus:ring-2 sm:w-52"
          />

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm shadow-sm outline-none ring-indigo-100 focus:border-indigo-500 focus:ring-2 sm:w-40"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat === 'all' ? 'All categories' : cat}
              </option>
            ))}
          </select>
        </div>
      </div>

      {error && (
        <div className="rounded-md border border-red-100 bg-red-50 px-3 py-2 text-xs text-red-700">
          {error}
        </div>
      )}

      {loading ? (
        <div className="flex min-h-[40vh] items-center justify-center text-sm text-slate-500">
          Loading templates...
        </div>
      ) : filteredTemplates.length === 0 ? (
        <div className="flex min-h-[40vh] items-center justify-center text-sm text-slate-500">
          No templates match your filters yet.
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredTemplates.map((t) => (
            <TemplateCard
              key={t.id}
              template={t}
              isFavorite={favoriteIds.has(t.id)}
              disabled={favoriteSubmittingId === t.id}
              onToggleFavorite={handleToggleFavorite}
            />
          ))}
        </div>
      )}
    </div>
  )
}

