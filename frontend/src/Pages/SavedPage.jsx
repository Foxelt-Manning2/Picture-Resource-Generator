import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import SavedCollections from '../Components/Saved_Collections'
import Seo from '../Components/Seo'
import { SITE_NAME } from '../config/site'

const SavedPage = () => {
  const navigate = useNavigate()

  const handleSearch = (query, source) => {
    const nextQuery = (query || '').trim()
    if (!nextQuery) {
      navigate('/')
      return
    }

    const params = new URLSearchParams()
    params.set('q', nextQuery)
    if (source) params.set('tab', source)
    navigate({ pathname: '/', search: `?${params.toString()}` })
  }

  return (
    <div className='app-shell'>
      <Seo
        title={`Saved Collections`}
        description='View your saved image collections, grouped by search query, with quick access to reopen related searches.'
        robots='noindex,follow'
      />
      <header className='app-header'>
        <div className='page-shell flex flex-col gap-3 py-3 sm:flex-row sm:items-center sm:justify-between sm:py-4'>
          <Link to='/' className='brand-link'>
            {SITE_NAME}
          </Link>
          <div className='top-nav'>
            <Link to='/' className='nav-link-active'>
              Search
            </Link>
            <Link to='/settings' className='nav-link'>
              Settings
            </Link>
          </div>
        </div>
      </header>

      <main className='page-main'>
        <SavedCollections onSearch={handleSearch} />
      </main>
    </div>
  )
}

export default SavedPage
