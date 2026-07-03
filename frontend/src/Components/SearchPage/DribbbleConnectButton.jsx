const DribbbleConnectButton = () => {
  const backendUrl = import.meta.env.VITE_BACKEND_URL || 'http://localhost:3000'

  return (
    <div className="mx-auto mb-8 max-w-5xl rounded-2xl border border-white/10 bg-[#171717] p-4 sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-400">Dribbble OAuth</div>
          <h2 className="mt-1 text-xl font-bold text-white sm:text-2xl">Connect Dribbble to unlock search</h2>
          <p className="mt-2 max-w-2xl text-sm text-gray-400">
            Use the backend OAuth flow to authorize Dribbble now, then you can wire the search results once the token is available.
          </p>
        </div>

        <a
          href={`${backendUrl}/auth/dribbble`}
          className="button-secondary inline-flex w-full items-center justify-center sm:w-auto"
        >
          Connect Dribbble
        </a>
      </div>
    </div>
  )
}

export default DribbbleConnectButton