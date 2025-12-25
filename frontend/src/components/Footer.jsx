import logo from '../assets/logo.png'

function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="bg-[#0b0f1a] text-gray-300 relative overflow-hidden">
      {/* decorative concentric circles to match Team section */}
      <div className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full border border-white/10" aria-hidden="true" />
      <div className="pointer-events-none absolute left-24 -top-40 h-[28rem] w-[28rem] rounded-full border border-white/10" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-32 top-1/3 h-96 w-96 rounded-full border border-white/10" aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-3">
              <img src={logo} alt="5 Dollar Club" className="h-9 w-9 rounded" />
              <span className="text-white text-lg font-semibold">5 Dollar Club</span>
            </div>
            <p className="mt-4 text-sm text-gray-400">
              Instant remote computer help for just $5 per issue. Fast, friendly, and secure.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white tracking-wide">Quick Links</h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li><a className="hover:text-white" href="/">Home</a></li>
              <li><a className="hover:text-white" href="/how-it-works">How It Works</a></li>
              <li><a className="hover:text-white" href="/pricing">Pricing</a></li>
              <li><a className="hover:text-white" href="/#team">Team</a></li>
              <li><a className="hover:text-white" href="/#contact">Contact</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white tracking-wide">Contact</h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li><span className="text-gray-400">Email:</span> support@5dollarclub.com</li>
              <li><span className="text-gray-400">Hours:</span> 7 days a week</li>
            </ul>
            <div className="mt-4 flex items-center gap-3">
              <a href="#" aria-label="Twitter" className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 hover:border-white/30 hover:bg-white/5">
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4"><path d="M8.29 20c7.547 0 11.675-6.253 11.675-11.675 0-.177 0-.355-.012-.53A8.348 8.348 0 0 0 22 5.92a8.19 8.19 0 0 1-2.357.646A4.118 4.118 0 0 0 21.448 4.1a8.224 8.224 0 0 1-2.606.996A4.107 4.107 0 0 0 15.448 4c-2.266 0-4.103 1.837-4.103 4.103 0 .322.036.635.106.935A11.65 11.65 0 0 1 3.15 4.9a4.103 4.103 0 0 0 1.27 5.477 4.073 4.073 0 0 1-1.86-.513v.052c0 2.017 1.436 3.699 3.345 4.081a4.1 4.1 0 0 1-1.853.07 4.106 4.106 0 0 0 3.834 2.85A8.233 8.233 0 0 1 2 18.407 11.616 11.616 0 0 0 8.29 20"/></svg>
              </a>
              <a href="#" aria-label="Facebook" className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 hover:border-white/30 hover:bg-white/5">
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4"><path d="M22 12.06C22 6.49 17.52 2 11.94 2 6.36 2 1.88 6.49 1.88 12.06c0 5.01 3.66 9.16 8.44 9.96v-7.04H7.9v-2.92h2.42V9.41c0-2.4 1.43-3.72 3.62-3.72 1.05 0 2.15.19 2.15.19v2.37h-1.21c-1.2 0-1.57.75-1.57 1.52v1.82h2.67l-.43 2.92h-2.24V22c4.78-.8 8.44-4.95 8.44-9.94Z"/></svg>
              </a>
              <a href="#" aria-label="LinkedIn" className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 hover:border-white/30 hover:bg-white/5">
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4"><path d="M20.45 20.45h-3.55v-5.39c0-1.29-.02-2.95-1.8-2.95-1.8 0-2.07 1.4-2.07 2.86v5.48H9.48V9h3.4v1.56h.05c.47-.89 1.62-1.82 3.34-1.82 3.58 0 4.24 2.36 4.24 5.42v6.29ZM5.34 7.39a2.06 2.06 0 1 1 0-4.11 2.06 2.06 0 0 1 0 4.11Zm-1.78 13.06h3.56V9h-3.56v11.45Z"/></svg>
              </a>
            </div>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white tracking-wide">Newsletter</h3>
            <p className="mt-4 text-sm text-gray-400">Get occasional tips and updates. No spam.</p>
            <form className="mt-4 flex gap-2">
              <input className="w-full rounded-md border border-white/10 bg-white/5 px-3 py-2 text-sm text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-white/20" placeholder="you@example.com" />
              <button type="button" className="rounded-md bg-white px-3 py-2 text-sm font-medium text-gray-900 hover:bg-gray-100">Subscribe</button>
            </form>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 text-xs sm:text-sm text-gray-400 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p>© {year} 5 Dollar Club. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-white">Privacy</a>
            <a href="#" className="hover:text-white">Terms</a>
            <a href="#" className="hover:text-white">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer



