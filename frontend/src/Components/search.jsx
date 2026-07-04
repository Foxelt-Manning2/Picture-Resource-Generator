import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useLocation, useNavigate } from 'react-router-dom'
import Seo from './Seo'
import {
    saveSearch,
    searchExists,
    getSearch,
    getRecentSearches,
    saveInspirationLink,
    getInspirationLinks
} from '../utils/cacheLogic'
import { SITE_NAME } from '../config/site'
import SearchHeader from './SearchPage/SearchHeader'
import SearchDiscovery from './SearchPage/SearchDiscovery'
import SearchResults from './SearchPage/SearchResults'
import DribbbleConnectButton from './SearchPage/DribbbleConnectButton'

const api = 'https://ab-pinetrest.abrahamdw882.workers.dev/'
const PLACEHOLDER = 'https://placehold.co/400x600/333/ffffff?text=No+Preview'
const FEATURED_TERMS = [
    'dark aesthetic',
    'minimal wallpaper',
    'fashion inspiration',
    'home office setup',
    'travel photography',
    'nature textures'
]

const DRIBBBLE_TOKEN_KEY = 'dribbble_token'

const SearchPinterest = ({ pageKey = 'pinterest', showDribbbleOAuth = false }) => {
    const [query, setQuery] = useState('')
    const activePage = pageKey
    const [imageData, setImageData] = useState({ pinterest: [], dribbble: [] })
    const [visiblityCount, setVisibilityCount] = useState(20)
    const [q, setQ] = useState('')
    const [loading, setLoading] = useState(false)
    const [homeTab, setHomeTab] = useState('recent')
    const [homePreviews, setHomePreviews] = useState([])
    const [previewLoading, setPreviewLoading] = useState(false)
    const location = useLocation()
    const navigate = useNavigate()
    const suggestions = FEATURED_TERMS
    const dribbbleToken = localStorage.getItem(DRIBBBLE_TOKEN_KEY)

    useEffect(() => {
        const params = new URLSearchParams(location.search)
        const routeQuery = params.get('q') || ''

        // The page route now defines the active section.

        if (!routeQuery) {
            setQuery('')
            setQ('')
            setLoading(false)
            setVisibilityCount(20)
            if (activePage === 'dribbble') {
                const callbackToken = params.get('token') || ''
                if (callbackToken) {
                    localStorage.setItem(DRIBBBLE_TOKEN_KEY, callbackToken)
                    navigate({ pathname: '/dribbble', search: '' }, { replace: true })
                }
            }
            return
        }

        setQuery(routeQuery)
        setQ(routeQuery)
        setVisibilityCount(20)
    }, [location.search, activePage, navigate])

    useEffect(() => {
        const fetchImages = async () => {
            if (!q) return
            setLoading(true)

            try {
                if (searchExists(q, activePage)) {
                    const cached = getSearch(q, activePage)
                    setImageData((prev) => ({ ...prev, [activePage]: cached.images || [] }))
                    setLoading(false)
                    return
                }

                const res = activePage === 'dribbble'
                    ? await axios.get(`${import.meta.env.VITE_BACKEND_URL || 'http://localhost:3000'}/api/dribbble/search`, {
                        params: { query: q },
                        headers: dribbbleToken ? { Authorization: `Bearer ${dribbbleToken}` } : undefined
                    })
                    : await axios.get(`${api}?query=${q}`)
                const newImages = res.data.data

                saveSearch(q, activePage, newImages)
                setImageData((prev) => ({ ...prev, [activePage]: newImages }))
            } catch (error) {
                console.error('Error fetching:', error)
            } finally {
                setLoading(false)
            }
        }

        fetchImages()
    }, [q, activePage, dribbbleToken])

    useEffect(() => {
        if (q) return

        let active = true

        const loadPreviewImages = async () => {
            setPreviewLoading(true)

            try {
                const cachedInspirations = getInspirationLinks()
                const previewData = await Promise.all(FEATURED_TERMS.map(async (term) => {
                    const localInspiration = cachedInspirations.find((item) => item.term === term && item.source === activePage)
                    if (localInspiration?.image) {
                        return { term, image: localInspiration.image }
                    }

                    const cached = searchExists(term, activePage) ? getSearch(term, activePage) : null
                    let images = cached?.images || []

                    if (!images.length) {
                        const res = activePage === 'dribbble'
                            ? await axios.get(`${import.meta.env.VITE_BACKEND_URL || 'http://localhost:3000'}/api/dribbble/search`, {
                                params: { query: term },
                                headers: dribbbleToken ? { Authorization: `Bearer ${dribbbleToken}` } : undefined
                            })
                            : await axios.get(`${api}?query=${encodeURIComponent(term)}`)
                        images = res.data?.data || []
                    }

                    const firstImage = images?.[0]?.image || images?.[0]?.images || images?.[0]?.url || images?.[0]?.src || images?.[0] || null

                    if (firstImage) {
                        saveInspirationLink({ term, image: firstImage, source: activePage })
                    }

                    return firstImage ? { term, image: firstImage } : null
                }))

                if (active) {
                    setHomePreviews(previewData.filter(Boolean))
                }
            } catch (error) {
                console.error('Error loading home previews:', error)
            } finally {
                if (active) setPreviewLoading(false)
            }
        }

        loadPreviewImages()

        return () => {
            active = false
        }
    }, [q, activePage, dribbbleToken])

    const handleSearch = () => {
        if (!query.trim()) return

        const nextQuery = query.trim()
        const params = new URLSearchParams()
        params.set('q', nextQuery)
        params.set('tab', activePage)
        navigate({ pathname: `/${activePage}`, search: `?${params.toString()}` }, { replace: false })
        setQ(nextQuery)
        setVisibilityCount(20)
    }

    const handleHome = () => {
        setQuery('')
        setQ('')
        setLoading(false)
        setVisibilityCount(20)
        setImageData({ pinterest: [], dribbble: [] })
        setHomeTab('recent')
        navigate('/', { replace: true })
    }

    const recentSearches = getRecentSearches()
    const inspirationLinks = getInspirationLinks()

    const runQuickSearch = (nextQuery, tab = activePage) => {
        setQuery(nextQuery)
        const params = new URLSearchParams()
        params.set('q', nextQuery)
        params.set('tab', tab)
        navigate({ pathname: `/${tab}`, search: `?${params.toString()}` }, { replace: false })
        setQ(nextQuery)
        setVisibilityCount(20)
    }

    const canSearchDribbble = activePage !== 'dribbble' || Boolean(dribbbleToken)

    return (
        <div className="app-shell">
            <Seo
                title={q ? `${q} on ${activePage}` : `${SITE_NAME} visual search`}
                description={q ? `Explore ${q} inspiration from ${activePage}. Save results, revisit recent searches, and install the PWA.` : 'Search visual inspiration, save collections, and install the PWA for a faster experience.'}
            />

            <SearchHeader
                siteName={SITE_NAME}
                activePage={activePage}
                query={query}
                onHome={handleHome}
                onQueryChange={setQuery}
                onSearch={handleSearch}
            />

            <main className="page-main pt-10">
                {showDribbbleOAuth && <DribbbleConnectButton connected={Boolean(dribbbleToken)} />}

                {activePage === 'dribbble' && !dribbbleToken && (
                    <div className="mx-auto mb-8 max-w-5xl rounded-2xl border border-yellow-400/20 bg-yellow-600/10 p-4 text-sm text-yellow-200">
                        Connect Dribbble first. After OAuth completes, the token will be stored locally and you can search your Dribbble shots here.
                    </div>
                )}

                {activePage === 'dribbble' && !showDribbbleOAuth && (
                    <div className="mb-6">
                        <div className="rounded-lg border border-yellow-400/20 bg-yellow-600/10 p-3 text-center text-sm text-yellow-300">Us sorry — Dribbble tab is in development.</div>
                    </div>
                )}

                {!q && !loading && canSearchDribbble && (
                    <SearchDiscovery
                        activePage={activePage}
                        homeTab={homeTab}
                        setHomeTab={setHomeTab}
                        recentSearches={recentSearches}
                        suggestions={suggestions}
                        featuredTerms={FEATURED_TERMS}
                        previewLoading={previewLoading}
                        homePreviews={homePreviews}
                        inspirationLinks={inspirationLinks}
                        placeholder={PLACEHOLDER}
                        onQuickSearch={runQuickSearch}
                    />
                )}

                <SearchResults
                    loading={loading}
                    activePage={activePage}
                    imageData={imageData}
                    visiblityCount={visiblityCount}
                    onLoadMore={() => setVisibilityCount((prev) => prev + 20)}
                    query={q}
                />
            </main>
        </div>
    )
}

export default SearchPinterest
