export default function TemplateCard({ template, onToggleFavorite, isFavorite, disabled }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="relative h-40 bg-slate-100">
        {template.thumbnail_url ? (
          // eslint-disable-next-line jsx-a11y/img-redundant-alt
          <img
            src={template.thumbnail_url}
            alt={template.name}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-sm text-slate-400">
            No preview
          </div>
        )}
        {template.category && (
          <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-xs font-medium text-slate-700 shadow-sm">
            {template.category}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-2 px-4 py-3">
        <h3 className="truncate text-sm font-semibold text-slate-900">{template.name}</h3>
        <p className="line-clamp-2 text-xs text-slate-600">{template.description}</p>

        <div className="mt-3 flex items-center justify-between">
          <button
            disabled={disabled}
            onClick={() => onToggleFavorite?.(template)}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition ${
              isFavorite
                ? 'bg-amber-100 text-amber-800 hover:bg-amber-200'
                : 'bg-slate-900 text-white hover:bg-slate-800'
            } ${disabled ? 'opacity-60' : ''}`}
          >
            <span>{isFavorite ? 'Favorited' : 'Add to favorites'}</span>
          </button>
        </div>
      </div>
    </article>
  )
}

