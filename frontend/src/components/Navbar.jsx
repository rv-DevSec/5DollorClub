import { useRef, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import logo from '../assets/logo.png'

function Navbar() {
  const { state, actions } = useApp()
  const { isAuthenticated, user } = state
  const [open, setOpen] = useState(false)
  const [aboutOpen, setAboutOpen] = useState(false)
  const [mobileAboutOpen, setMobileAboutOpen] = useState(false)
  const aboutTimer = useRef(null)

  const handleLogout = async () => {
    try {
      await actions.logout()
      setOpen(false)
    } catch (error) {
      console.error('Logout failed:', error)
    }
  }

  const openAbout = () => {
    if (aboutTimer.current) { clearTimeout(aboutTimer.current); aboutTimer.current = null }
    setAboutOpen(true)
  }
  const closeAboutDelayed = () => {
    if (aboutTimer.current) clearTimeout(aboutTimer.current)
    aboutTimer.current = setTimeout(() => { setAboutOpen(false); aboutTimer.current = null }, 180)
  }
  const cancelAboutClose = () => {
    if (aboutTimer.current) { clearTimeout(aboutTimer.current); aboutTimer.current = null }
  }
  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative">
        <div className="flex h-16 items-center justify-between">
          <Link to="/" className="flex items-center gap-3 text-xl font-semibold text-gray-900">
            <img src={logo} alt="5 Dollar Club" className="h-8 w-8 rounded" />
            <span>5 Dollar Club</span>
          </Link>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <NavLink to="/" end className={({ isActive }) => isActive ? 'text-gray-900 font-medium' : 'text-gray-700 hover:text-gray-900'}>Home</NavLink>
            <NavLink to="/how-it-works" className={({ isActive }) => isActive ? 'text-gray-900 font-medium' : 'text-gray-700 hover:text-gray-900'}>How Its Work</NavLink>
            <NavLink to="/pricing" className={({ isActive }) => isActive ? 'text-gray-900 font-medium' : 'text-gray-700 hover:text-gray-900'}>Pricing</NavLink>
            <NavLink to="/posts" className={({ isActive }) => isActive ? 'text-gray-900 font-medium' : 'text-gray-700 hover:text-gray-900'}>Posts</NavLink>
            <div
              className="relative"
              onMouseEnter={openAbout}
              onMouseLeave={closeAboutDelayed}
            >
              <button
                className="inline-flex items-center gap-1 text-gray-700 hover:text-gray-900"
                aria-haspopup="menu"
                aria-expanded={aboutOpen}
                onFocus={openAbout}
                onBlur={closeAboutDelayed}
              >
                About Us
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4"><path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd"/></svg>
              </button>
              <div
                className={`about-dropdown absolute left-0 mt-2 w-44 rounded-md border border-gray-200 bg-white shadow-md p-1 transition-all duration-150 origin-top ${aboutOpen ? 'opacity-100 scale-100 visible' : 'opacity-0 scale-95 invisible'}`}
                onMouseEnter={cancelAboutClose}
                onMouseLeave={closeAboutDelayed}
              >
                <a href="/#team" className="block rounded px-3 py-2 text-gray-700 hover:bg-gray-50" onClick={() => setAboutOpen(false)}>Team</a>
                <a href="/#contact" className="block rounded px-3 py-2 text-gray-700 hover:bg-gray-50" onClick={() => setAboutOpen(false)}>Contact</a>
              </div>
            </div>
            
          </nav>
          <div className="hidden md:flex items-center gap-3">
            {isAuthenticated ? (
              <>
                <Link to="/dashboard" className="text-sm text-gray-700 hover:text-gray-900">
                  Dashboard
                </Link>
                <span className="text-sm text-gray-500">Welcome, {user?.name}</span>
                <button 
                  onClick={handleLogout}
                  className="text-sm text-gray-700 hover:text-gray-900"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="text-sm text-gray-700 hover:text-gray-900">Log in</Link>
                <Link to="/register" className="text-sm inline-flex items-center rounded-md bg-gray-900 px-3 py-2 text-white hover:bg-gray-800">Get Help Now</Link>
              </>
            )}
          </div>
          {/* Mobile hamburger */}
          <button
            type="button"
            className="md:hidden inline-flex items-center justify-center rounded-md border border-gray-300 p-2 text-gray-700 hover:bg-gray-50"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
              {open ? (
                <path fillRule="evenodd" d="M6.225 4.811a1 1 0 011.414 0L12 9.172l4.361-4.361a1 1 0 111.414 1.414L13.414 10.586l4.361 4.361a1 1 0 01-1.414 1.414L12 12l-4.361 4.361a1 1 0 01-1.414-1.414l4.361-4.361-4.361-4.361a1 1 0 010-1.414z" clipRule="evenodd" />
              ) : (
                <path fillRule="evenodd" d="M3.75 5.25A.75.75 0 014.5 4.5h15a.75.75 0 010 1.5h-15a.75.75 0 01-.75-.75zm0 7.25a.75.75 0 01.75-.75h15a.75.75 0 010 1.5h-15a.75.75 0 01-.75-.75zm0 6.5a.75.75 0 01.75-.75h15a.75.75 0 010 1.5h-15a.75.75 0 01-.75-.75z" clipRule="evenodd" />
              )}
            </svg>
          </button>
        </div>
        {/* Mobile dropdown overlay (absolute, transparent) */}
        <div
          aria-hidden={!open}
          className={`md:hidden absolute left-4 right-4 top-16 origin-top rounded-md bg-transparent overflow-visible transform transition duration-200 ${open ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 -translate-y-2 pointer-events-none'}`}
          style={{ willChange: 'transform, opacity' }}
          role="dialog" aria-modal="true"
          onKeyDown={(e) => { if (e.key === 'Escape') setOpen(false) }}
        >
          <div className="flex flex-col p-2 text-sm border border-gray-200 bg-white/75 backdrop-blur-md rounded-md" tabIndex={-1}>
            <NavLink to="/" end onClick={() => setOpen(false)} className={({ isActive }) => (isActive ? 'rounded px-3 py-2 bg-gray-100 text-gray-900' : 'rounded px-3 py-2 text-gray-700 hover:bg-gray-50')}>Home</NavLink>
            <NavLink to="/how-it-works" onClick={() => setOpen(false)} className={({ isActive }) => (isActive ? 'rounded px-3 py-2 bg-gray-100 text-gray-900' : 'rounded px-3 py-2 text-gray-700 hover:bg-gray-50')}>How Its Work</NavLink>
            <NavLink to="/pricing" onClick={() => setOpen(false)} className={({ isActive }) => (isActive ? 'rounded px-3 py-2 bg-gray-100 text-gray-900' : 'rounded px-3 py-2 text-gray-700 hover:bg-gray-50')}>Pricing</NavLink>
            <NavLink to="/posts" onClick={() => setOpen(false)} className={({ isActive }) => (isActive ? 'rounded px-3 py-2 bg-gray-100 text-gray-900' : 'rounded px-3 py-2 text-gray-700 hover:bg-gray-50')}>Posts</NavLink>
            {/* Mobile About Us dropdown */}
            <button
              type="button"
              className="mt-1 rounded px-3 py-2 text-gray-700 hover:bg-gray-50 inline-flex items-center justify-between"
              aria-expanded={mobileAboutOpen}
              onClick={() => setMobileAboutOpen((v) => !v)}
            >
              <span>About Us</span>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={`h-4 w-4 transition-transform ${mobileAboutOpen ? 'rotate-180' : ''}`}><path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd"/></svg>
            </button>
            <div className={`overflow-hidden transition-all ${mobileAboutOpen ? 'max-h-32 opacity-100' : 'max-h-0 opacity-0'}`}>
              <a href="/#team" onClick={() => { setOpen(false); setMobileAboutOpen(false) }} className="ml-4 mt-1 block rounded px-3 py-2 text-gray-700 hover:bg-gray-50">Team</a>
              <a href="/#contact" onClick={() => { setOpen(false); setMobileAboutOpen(false) }} className="ml-4 block rounded px-3 py-2 text-gray-700 hover:bg-gray-50">Contact</a>
            </div>
            <NavLink to="/posts" onClick={() => setOpen(false)} className={({ isActive }) => (isActive ? 'rounded px-3 py-2 bg-gray-100 text-gray-900' : 'rounded px-3 py-2 text-gray-700 hover:bg-gray-50')}>Posts</NavLink>
            <div className="my-2 h-px bg-gray-200" />
            {isAuthenticated ? (
              <>
                <Link to="/dashboard" onClick={() => setOpen(false)} className="rounded px-3 py-2 text-gray-700 hover:bg-gray-50">
                  Dashboard
                </Link>
                <div className="px-3 py-2 text-sm text-gray-500">
                  Welcome, {user?.name}
                </div>
                <button 
                  onClick={() => { handleLogout(); setOpen(false); }}
                  className="rounded px-3 py-2 text-gray-700 hover:bg-gray-50 text-left"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" onClick={() => setOpen(false)} className="rounded px-3 py-2 text-gray-700 hover:bg-gray-50">Log in</Link>
                <Link to="/register" onClick={() => setOpen(false)} className="mt-1 inline-flex items-center justify-center rounded-md bg-gray-900 px-3 py-2 text-white hover:bg-gray-800">Get Help Now</Link>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}

export default Navbar


