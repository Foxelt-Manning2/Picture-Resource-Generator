import ImageCard from '../ImageCard'

const SearchResults = ({ loading, activePage, imageData, visiblityCount, onLoadMore, query }) => {
  if (loading) {
    return (
      <div className="spinner-wrap">
        <div className="spinner" />
      </div>
    )
  }

  if (!imageData[activePage]?.length) {
    return (
      <section className="mx-auto max-w-5xl px-4 py-8 sm:py-12">
        <div className="rounded-2xl border border-dashed border-white/10 bg-[#171717] p-6 text-center sm:p-10">
          <div className="text-lg font-semibold text-white">
            {query ? `No ${activePage} results found` : `No ${activePage} results loaded yet`}
          </div>
          <p className="mt-2 text-sm text-gray-400">
            {query
              ? 'Try a different search term or wait for more Dribbble results to load.'
              : 'Use the featured searches above or connect Dribbble first if the banner is still visible.'}
          </p>
        </div>
      </section>
    )
  }

  return (
    <section>
      <div className="all-movies">
        <ul className="gallery-grid">
          {imageData[activePage].slice(0, visiblityCount).map((im, i) => (
            <li key={`${activePage}-${i}`} className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <ImageCard data={im} query={query} />
            </li>
          ))}
        </ul>
      </div>

      {visiblityCount < imageData[activePage].length && (
        <div className="flex justify-center py-12 sm:py-16">
          <button
            className="button-primary px-8 py-3 shadow-xl active:scale-95 sm:px-12 sm:py-4"
            onClick={onLoadMore}
          >
            More {activePage} results
          </button>
        </div>
      )}
    </section>
  )
}

export default SearchResults