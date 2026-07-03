import { Link } from 'react-router-dom'
import Seo from '../Components/Seo'
import { SITE_NAME, SITE_DESCRIPTION } from '../config/site'

const HomePage = () => {
  return (
    <div className="app-shell">
      <Seo
        title={`${SITE_NAME} home`}
        description={SITE_DESCRIPTION}
      />

      <main className="page-main flex min-h-screen items-center justify-center py-12">
        <section className="section-panel w-full max-w-4xl p-8 text-center sm:p-10">
          <div className="mx-auto mb-4 inline-flex rounded-full border border-white/10 bg-white/5 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-gray-300">
            Visual inspiration hub
          </div>

          <h1 className="mx-auto max-w-3xl text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Build and search your inspiration boards from one home.
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-base text-gray-400 sm:text-lg">
            Start with Pinterest search, connect Dribbble when you&apos;re ready, and keep saved inspiration organized in one place.
          </p>

          <div className="button-row mt-8 justify-center">
            <Link to="/pinterest" className="button-primary inline-flex justify-center">
              Open Pinterest search
            </Link>
            <Link to="/dribbble" className="button-secondary inline-flex justify-center">
              Connect Dribbble
            </Link>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            <Link to="/saved" className="soft-card p-4 text-left transition-transform hover:-translate-y-1">
              <div className="text-sm font-semibold uppercase tracking-[0.16em] text-gray-400">Saved</div>
              <div className="mt-2 text-lg font-bold text-white">Open collections</div>
            </Link>
            <Link to="/settings" className="soft-card p-4 text-left transition-transform hover:-translate-y-1">
              <div className="text-sm font-semibold uppercase tracking-[0.16em] text-gray-400">Settings</div>
              <div className="mt-2 text-lg font-bold text-white">Manage storage</div>
            </Link>
            <div className="soft-card p-4 text-left">
              <div className="text-sm font-semibold uppercase tracking-[0.16em] text-gray-400">PWA</div>
              <div className="mt-2 text-lg font-bold text-white">Install for faster access</div>
            </div>
          </div>
        </section>
      </main>

    </div>
  )
}

export default HomePage