import { useEffect, useMemo, useRef, useState } from 'react'

function HeroSection() {
  const heading = 'Instant remote computer help for just $5 per issue'

  const renderAnimatedHeading = () => (
    <>
      {heading.split('').map((ch, idx) => (
        <span
          key={idx}
          className="hero-letter"
          style={{ animationDelay: `${idx * 40}ms` }}
        >
          {ch === ' ' ? '\u00A0' : ch}
        </span>
      ))}
    </>
  )

  // Auto-detect banner images: banner*.jpg/png/webp
  const heroImages = useMemo(() => {
    const globbed = import.meta.glob('../assets/banner*.{jpg,jpeg,png,webp}', { eager: true, as: 'url' })
    const urls = Object.values(globbed)
    return urls.length > 0 ? urls : ['/src/assets/banner.jpg']
  }, [])

  const [index, setIndex] = useState(0)
  const touchStartX = useRef(null)
  const touchDeltaX = useRef(0)

  const prevSlide = () => setIndex((i) => (i - 1 + heroImages.length) % heroImages.length)
  const nextSlide = () => setIndex((i) => (i + 1) % heroImages.length)
  useEffect(() => {
    if (heroImages.length <= 1) return
    const t = setInterval(() => {
      setIndex((i) => (i + 1) % heroImages.length)
    }, 7000)
    return () => clearInterval(t)
  }, [heroImages.length])
  return (
    <section className="relative isolate overflow-hidden">
      {/* crossfade slider */}
      <div className="absolute inset-0 -z-10">
        {heroImages.map((src, i) => (
          <div
            key={`${src}-${i}`}
            className="absolute inset-0 bg-center bg-cover hero-zoom-bg hero-slide"
            style={{ backgroundImage: `url(${src})`, opacity: i === index ? 1 : 0, transform: i === index ? 'scale(1)' : 'scale(1.04)' }}
            aria-hidden="true"
          />
        ))}
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/30 via-black/20 to-black/40" aria-hidden="true" />
      <div
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24 sm:py-36"
        onTouchStart={(e) => { touchStartX.current = e.changedTouches[0].clientX; touchDeltaX.current = 0 }}
        onTouchMove={(e) => { if (touchStartX.current != null) touchDeltaX.current = e.changedTouches[0].clientX - touchStartX.current }}
        onTouchEnd={() => {
          const threshold = 40
          if (touchDeltaX.current > threshold) prevSlide()
          else if (touchDeltaX.current < -threshold) nextSlide()
          touchStartX.current = null; touchDeltaX.current = 0
        }}
      >
        <div className="mx-auto max-w-3xl text-center text-white hero-animate">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-white" aria-label={heading}>
            {renderAnimatedHeading()}
          </h1>
          <p className="mt-6 text-lg text-gray-100">
            Get professional tech support in minutes. No subscriptions. No hidden fees. Just fast, friendly help when you need it.
          </p>
        </div>

        {/* slider arrows */}
        {heroImages.length > 1 && (
          <div className="pointer-events-none absolute inset-0 -z-0">
            <div className="pointer-events-auto absolute inset-x-0 bottom-6 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous slide"
                className="rounded-full bg-white/70 hover:bg-white text-gray-900 p-2 shadow-sm"
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5"><path fillRule="evenodd" d="M15.53 4.47a.75.75 0 010 1.06L9.06 12l6.47 6.47a.75.75 0 11-1.06 1.06l-7-7a.75.75 0 010-1.06l7-7a.75.75 0 011.06 0z" clipRule="evenodd"/></svg>
              </button>
              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next slide"
                className="rounded-full bg-white/70 hover:bg-white text-gray-900 p-2 shadow-sm"
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5"><path fillRule="evenodd" d="M8.47 19.53a.75.75 0 010-1.06L14.94 12 8.47 5.53a.75.75 0 111.06-1.06l7 7a.75.75 0 010 1.06l-7 7a.75.75 0 01-1.06 0z" clipRule="evenodd"/></svg>
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

export default HeroSection


