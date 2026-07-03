import { Link } from 'react-router-dom'

const SearchHeader = ({
  siteName,
  activePage,
  query,
  onHome,
  onQueryChange,
  onSearch
}) => {
  return (
    <header className="app-header">
      <div className="page-shell py-3 space-y-3 sm:space-y-4 sm:py-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:gap-6">
          <div className="flex flex-wrap items-center gap-2 text-2xl font-bold tracking-tighter text-[#E60023] sm:gap-3 cursor-pointer">
            <button type="button" onClick={onHome}>{siteName}</button>
            <Link to="/saved" className="nav-link">Saved</Link>
            <Link to="/settings" className="nav-link">Settings</Link>
          </div>

          <nav className="pill-bar">
            <Link
              to="/pinterest"
              className={`pill-button ${activePage === 'pinterest' ? 'pill-button-active' : 'pill-button-inactive'}`}
            >
              pinterest
            </Link>
            <Link
              to="/dribbble"
              className={`pill-button ${activePage === 'dribbble' ? 'pill-button-active' : 'pill-button-inactive'}`}
            >
              dribbble
            </Link>
          </nav>

          <div className="search-shell">
            <input
              type="text"
              placeholder={`Search ${activePage}...`}
              value={query}
              onChange={(e) => onQueryChange(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && onSearch()}
              className="search-input"
            />
            <span className="search-icon">
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </span>
          </div>
        </div>
      </div>
    </header>
  )
}

export default SearchHeader