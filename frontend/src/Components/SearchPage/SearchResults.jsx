import ImageCard from '../ImageCard'

const SearchResults = ({ loading, activePage, imageData, visiblityCount, onLoadMore, query }) => {
  if (loading) {
    return (
      <div className="spinner-wrap">
        <div className="spinner" />
      </div>
    )
  }

  if (!imageData[activePage]?.length) return null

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