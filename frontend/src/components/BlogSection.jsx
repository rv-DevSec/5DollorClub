import { useRef, useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import LoadingSpinner from './LoadingSpinner.jsx'

function BlogCard({ post }) {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  return (
    <Link 
      to={`/posts/${post._id}`}
      className="shrink-0 snap-start w-72 sm:w-80 rounded-xl border border-gray-200 bg-white p-4 shadow-sm hover:shadow-md transition-shadow duration-200 block"
    >
      <div className="h-40 w-full rounded-lg bg-gray-100 overflow-hidden">
        <img 
          src={post.coverImage || 'https://picsum.photos/seed/pc1/480/300'} 
          alt={post.title} 
          className="h-full w-full object-cover" 
          loading="lazy"
        />
      </div>
      <h3 className="mt-4 line-clamp-2 text-base font-semibold text-gray-900 hover:text-gray-700 transition-colors">{post.title}</h3>
      <p className="mt-1 text-sm text-gray-600 line-clamp-2">{post.excerpt}</p>
      <div className="mt-3 text-xs text-gray-500">
        {formatDate(post.createdAt)} · {post.author?.name || 'Admin'}
      </div>
    </Link>
  )
}

function BlogSection() {
  const { state, actions } = useApp()
  const { posts, isLoading, error } = state

  const scrollerRef = useRef(null)
  const isPointerDownRef = useRef(false)
  const startXRef = useRef(0)
  const scrollLeftRef = useRef(0)
  const [, setDragging] = useState(false)

  // Fetch posts on component mount
  useEffect(() => {
    actions.fetchPosts({ isPublished: true })
  }, [])

  const scrollByCards = (dir) => {
    const el = scrollerRef.current
    if (!el) return
    const cardWidth = el.querySelector('article')?.offsetWidth || 320
    el.scrollTo({ left: el.scrollLeft + dir * (cardWidth + 16) * 2, behavior: 'smooth' })
  }

  const onPointerDown = (e) => {
    const el = scrollerRef.current
    if (!el) return
    isPointerDownRef.current = true
    startXRef.current = e.pageX - el.offsetLeft
    scrollLeftRef.current = el.scrollLeft
    setDragging(true)
  }
  const onPointerLeave = () => { isPointerDownRef.current = false; setDragging(false) }
  const onPointerUp = () => { isPointerDownRef.current = false; setDragging(false) }
  const onPointerMove = (e) => {
    const el = scrollerRef.current
    if (!el || !isPointerDownRef.current) return
    e.preventDefault()
    const x = e.pageX - el.offsetLeft
    const walk = (x - startXRef.current) * 1.15
    el.scrollLeft = scrollLeftRef.current - walk
  }

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col items-center text-center gap-4">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">Tip to Fix posts</h2>
            <p className="mt-2 text-gray-600">Explore tech tips and quick fixes. Showing 4 at a time.</p>
          </div>
          <div className="hidden sm:flex items-center gap-2">
            <button onClick={() => scrollByCards(-1)} className="rounded-full border border-gray-300 bg-white p-2 text-gray-700 hover:bg-gray-50" aria-label="Previous">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5"><path fillRule="evenodd" d="M15.53 4.47a.75.75 0 010 1.06L9.06 12l6.47 6.47a.75.75 0 11-1.06 1.06l-7-7a.75.75 0 010-1.06l7-7a.75.75 0 011.06 0z" clipRule="evenodd" /></svg>
            </button>
            <button onClick={() => scrollByCards(1)} className="rounded-full border border-gray-300 bg-white p-2 text-gray-700 hover:bg-gray-50" aria-label="Next">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5"><path fillRule="evenodd" d="M8.47 19.53a.75.75 0 010-1.06L14.94 12 8.47 5.53a.75.75 0 111.06-1.06l7 7a.75.75 0 010 1.06l-7 7a.75.75 0 01-1.06 0z" clipRule="evenodd" /></svg>
            </button>
          </div>
        </div>

        {isLoading ? (
          <div className="mt-8">
            <LoadingSpinner size="md" color="blue" />
          </div>
        ) : error ? (
          <div className="mt-8 text-center text-red-600">
            <p>Failed to load posts: {error}</p>
          </div>
        ) : (
          <div
            ref={scrollerRef}
            className="mt-8 flex gap-4 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-2 select-none"
            onMouseDown={onPointerDown}
            onMouseLeave={onPointerLeave}
            onMouseUp={onPointerUp}
            onMouseMove={onPointerMove}
          >
            {posts.map((post) => (
              <BlogCard key={post._id} post={post} />
            ))}
            {/* shows 4 per view on lg (~80*4 + gaps) */}
          </div>
        )}
      </div>
    </section>
  )
}

export default BlogSection


