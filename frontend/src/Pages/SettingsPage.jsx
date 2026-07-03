import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Seo from '../Components/Seo'
import { SITE_NAME } from '../config/site'
import {
  getCollectionSettings,
  setCollectionSettings,
  getCollectionRetentionMs,
  pruneCollections,
  getCollections
} from '../utils/cacheLogic'

const unitOptions = [
  { value: 'hours', label: 'Hours' },
  { value: 'days', label: 'Days' },
  { value: 'weeks', label: 'Weeks' },
  { value: 'months', label: 'Months' }
]

const SettingsPage = () => {
  const [value, setValue] = useState('')
  const [unit, setUnit] = useState('')
  const [status, setStatus] = useState('')
  const [savedCount, setSavedCount] = useState(0)

  useEffect(() => {
    const settings = getCollectionSettings()
    setValue(settings.value || '')
    setUnit(settings.unit || '')
    setSavedCount(getCollections().length)
  }, [])

  const handleSave = () => {
    if (!value || Number(value) <= 0 || !unit) {
      setStatus('Enter a retention value and choose a unit before saving.')
      return
    }

    setCollectionSettings({ value, unit })
    setStatus('Collection retention saved.')
  }

  const handlePrune = () => {
    const retentionMs = getCollectionRetentionMs({ value, unit })
    if (!retentionMs) {
      setStatus('Set a valid retention time first.')
      return
    }

    const nextItems = pruneCollections(retentionMs)
    setSavedCount(nextItems.length)
    setStatus('Old saved collections cleared.')
  }

  return (
    <div className='app-shell'>
      <Seo
        title='Collection Settings'
        description='Set how long saved collections should remain stored before you clear them manually.'
        robots='noindex,follow'
      />
      <header className='app-header'>
        <div className='page-shell flex flex-col gap-3 py-3 sm:flex-row sm:items-center sm:justify-between sm:py-4'>
          <Link to='/' className='brand-link'>
            {SITE_NAME}
          </Link>
          <div className='top-nav'>
            <Link to='/' className='nav-link'>
              Search
            </Link>
            <Link to='/saved' className='nav-link'>
              Saved
            </Link>
          </div>
        </div>
      </header>

      <main className='page-main max-w-3xl space-y-8 py-8 sm:py-10'>
        <section className='section-panel'>
          <h1 className='section-heading'>Collection Settings</h1>
          <p className='section-copy'>Choose how long saved collections should stay before you clear them manually.</p>

          <div className='mt-6 grid gap-4 sm:grid-cols-[1fr_auto] sm:items-end'>
            <label className='block'>
              <span className='muted-label'>Retention value</span>
              <input
                type='number'
                min='1'
                value={value}
                onChange={(e) => setValue(e.target.value)}
                placeholder='Enter a value'
                className='field-input'
              />
            </label>

            <label className='block'>
              <span className='muted-label'>Unit</span>
              <select
                value={unit}
                onChange={(e) => setUnit(e.target.value)}
                className='field-select'
              >
                <option value=''>Select a unit</option>
                {unitOptions.map(option => (
                  <option key={option.value} value={option.value}>{option.label}</option>
                ))}
              </select>
            </label>
          </div>

          <div className='button-row mt-6'>
            <button onClick={handleSave} className='button-primary'>
              Save settings
            </button>
            <button onClick={handlePrune} className='button-danger'>
              Clear collections now
            </button>
          </div>

          <div className='mt-4 text-sm text-gray-400'>
            Saved collections count: {savedCount}
          </div>

          {getCollectionRetentionMs({ value, unit }) && (
            <div className='mt-2 text-sm text-gray-500'>
              Current prune window: {value} {unit}
            </div>
          )}

          {status && (
            <div className='mt-4 text-sm text-gray-300'>{status}</div>
          )}
        </section>
      </main>
    </div>
  )
}

export default SettingsPage
