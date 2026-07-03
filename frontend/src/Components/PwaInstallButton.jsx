import React, { useEffect, useState } from 'react'

const PwaInstallButton = () => {
  const [deferredPrompt, setDeferredPrompt] = useState(null)
  const [canInstall, setCanInstall] = useState(false)
  const [showHelp, setShowHelp] = useState(false)
  const [status, setStatus] = useState('Checking install availability...')
  const [dismissed, setDismissed] = useState(() => sessionStorage.getItem('pwa-banner-dismissed') === 'true')
  const isStandalone = window.matchMedia?.('(display-mode: standalone)')?.matches || window.navigator.standalone

  useEffect(() => {
    const handleBeforeInstallPrompt = (event) => {
      event.preventDefault()
      setDeferredPrompt(event)
      setCanInstall(true)
      setStatus('Installable now')
    }

    const handleAppInstalled = () => {
      setDeferredPrompt(null)
      setCanInstall(false)
      setShowHelp(false)
      setStatus('Installed')
    }

    const checkStandAlone = () => {
      if (window.matchMedia?.('(display-mode: standalone)')?.matches || window.navigator.standalone) {
        setStatus('Running as installed app')
      } else if (!deferredPrompt) {
        setStatus('Not installable yet')
      }
    }

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt)
    window.addEventListener('appinstalled', handleAppInstalled)
    checkStandAlone()

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt)
      window.removeEventListener('appinstalled', handleAppInstalled)
    }
  }, [deferredPrompt])

  const handleInstall = async () => {
    if (!deferredPrompt) {
      setShowHelp(prev => !prev)
      return
    }

    deferredPrompt.prompt()
    await deferredPrompt.userChoice
    setDeferredPrompt(null)
    setCanInstall(false)
    setShowHelp(false)
  }

  const handleDismiss = () => {
    setShowHelp(false)
    setDismissed(true)
    sessionStorage.setItem('pwa-banner-dismissed', 'true')
  }

  if (isStandalone || dismissed) return null

  return (
    <div className='install-banner'>
      <div className='install-card'>
        <button
          type='button'
          onClick={handleDismiss}
          className='install-dismiss'
          aria-label='Dismiss PWA banner'
          title='Dismiss'
        >
          <svg className='h-4 w-4' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
            <path strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' d='M6 18L18 6M6 6l12 12' />
          </svg>
        </button>

        <div className='flex items-center justify-between gap-3'>
          <div className='min-w-0'>
            <div className='text-xs font-semibold uppercase tracking-[0.2em] text-gray-400'>PWA</div>
            <div className='truncate text-sm font-bold text-white'>{status}</div>
            <div className='mt-1 text-[11px] text-gray-400'>
              {canInstall ? 'Browser prompt is available' : 'Use browser menu or wait for install eligibility'}
            </div>
          </div>

          <button
            type='button'
            onClick={handleInstall}
             className='install-action mt-8 translate-y-1'
            title={canInstall ? 'Install the app' : 'Install instructions'}
          >
            {canInstall ? 'Install app' : 'Help'}
          </button>
        </div>

        {showHelp && !canInstall && (
        <div className='install-help'>
          <div className='font-bold text-white mb-1'>Install this app</div>
          <p className='leading-5'>
            If your browser does not show the install prompt, open the browser menu and choose
            <span className='font-semibold text-white'> Install app</span> or
            <span className='font-semibold text-white'> Add to Home Screen</span>.
            
            <p className='mt-4 text-white'> Please note that only supported on <span className="font-bold text-red-300"><br/> Edge <br /> Brave <br /> Samsung Internet <br/>  Opera and Chrome</span> .</p>
          </p>
          <button
            type='button'
            onClick={() => setShowHelp(false)}
            className='install-help-close'
          >
            Close
          </button>
        </div>
        )}
      </div>
    </div>
  )
}

export default PwaInstallButton;