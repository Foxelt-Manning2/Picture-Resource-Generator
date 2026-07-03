const SearchDiscovery = ({
  activePage,
  homeTab,
  setHomeTab,
  recentSearches,
  suggestions,
  featuredTerms,
  previewLoading,
  homePreviews,
  inspirationLinks,
  placeholder,
  onQuickSearch
}) => {
  return (
    <div className="py-10 px-2 sm:py-14">
      <div className="text-center">
        <h1 className="mb-4 bg-linear-to-b from-white to-gray-500 bg-clip-text text-4xl font-bold text-transparent sm:text-5xl lg:text-6xl">
          Get your next <br /> {activePage} idea
        </h1>
      </div>

      <div className="mx-auto mt-8 max-w-5xl">
        <div className="pill-bar mx-auto">
          <button
            type="button"
            onClick={() => setHomeTab('recent')}
            className={`pill-button whitespace-nowrap ${homeTab === 'recent' ? 'pill-button-active' : 'pill-button-inactive'}`}
          >
            Recent Searches
          </button>
          <button
            type="button"
            onClick={() => setHomeTab('suggestions')}
            className={`pill-button whitespace-nowrap ${homeTab === 'suggestions' ? 'pill-button-active' : 'pill-button-inactive'}`}
          >
            Suggestions
          </button>
        </div>

        {homeTab === 'recent' ? (
          <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3 lg:grid-cols-4">
            {recentSearches.length > 0 ? recentSearches.map((item) => (
              <button
                key={`${item.source}-${item.query}-${item.timestamp}`}
                type="button"
                onClick={() => onQuickSearch(item.query, item.source || activePage)}
                className="grid-card group rounded-2xl px-3 py-3"
              >
                <div className="truncate text-sm font-semibold text-white">{item.query}</div>
                <div className="mt-1 text-xs capitalize text-gray-400">{item.source || 'pinterest'}</div>
              </button>
            )) : (
              <div className="col-span-full rounded-2xl border border-dashed border-white/10 bg-[#171717] px-4 py-8 text-center text-sm text-gray-400">
                Recent searches will appear here after you search.
              </div>
            )}
          </div>
        ) : (
          <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3 lg:grid-cols-4">
            {suggestions.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => onQuickSearch(item, activePage)}
                className="grid-card group rounded-2xl px-3 py-3"
              >
                <div className="truncate text-sm font-semibold text-white">{item}</div>
                <div className="mt-1 text-xs text-gray-400">Tap to search</div>
              </button>
            ))}
          </div>
        )}

        <div className="mt-8">
          <div className="mb-3 flex items-center justify-between">
            <div className="text-sm font-bold uppercase tracking-[0.2em] text-gray-300 sm:text-base">Featured searches</div>
            <div className="text-xs text-gray-500">Tap any card to search it</div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
            {(previewLoading || homePreviews.length === 0)
              ? featuredTerms.slice(0, 6).map((term) => (
                <div key={term} className="grid-card group">
                  <div className="aspect-3/4 animate-pulse bg-[#222]" />
                  <div className="p-3">
                    <div className="h-4 w-3/4 rounded-full bg-white/10" />
                  </div>
                </div>
              ))
              : homePreviews.map(({ term, image }) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => onQuickSearch(term, activePage)}
                  className="grid-card group"
                >
                  <div className="grid-card-media">
                    <img
                      src={image}
                      alt={term}
                      className="grid-card-img"
                      loading="lazy"
                      onError={(e) => { e.target.onerror = null; e.target.src = placeholder }}
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent" />
                    <div className="absolute bottom-3 left-3 right-3">
                      <div className="preview-badge">Preview</div>
                    </div>
                  </div>
                  <div className="grid-card-copy">
                    <div className="grid-card-title">{term}</div>
                    <div className="grid-card-subtitle">Search and open the first result</div>
                  </div>
                </button>
              ))}
          </div>
        </div>

        <div className="mt-8">
          <div className="mb-3 flex items-center justify-between">
            <div className="text-sm font-bold uppercase tracking-[0.2em] text-gray-300 sm:text-base">Saved inspiration links</div>
            <div className="text-xs text-gray-500">Stored locally in your browser</div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
            {inspirationLinks.length > 0 ? inspirationLinks.slice(0, 6).map(({ id, term, image }) => (
              <button
                key={id}
                type="button"
                onClick={() => onQuickSearch(term, activePage)}
                className="grid-card group"
              >
                <div className="grid-card-media">
                  <img
                    src={image}
                    alt={term}
                    className="grid-card-img"
                    loading="lazy"
                    onError={(e) => { e.target.onerror = null; e.target.src = placeholder }}
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3">
                    <div className="preview-badge">Local</div>
                  </div>
                </div>
                <div className="grid-card-copy">
                  <div className="grid-card-title">{term}</div>
                  <div className="grid-card-subtitle">Saved to local storage</div>
                </div>
              </button>
            )) : (
              <div className="col-span-full rounded-2xl border border-dashed border-white/10 bg-[#171717] px-4 py-8 text-center text-sm text-gray-400">
                Inspiration links will appear here after previews load.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default SearchDiscovery