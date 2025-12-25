import { useMemo, useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import LoadingSpinner from '../components/LoadingSpinner.jsx'

function PostCard({ post }) {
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
      className="rounded-xl border border-gray-200 bg-white overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-200 block"
    >
      <img 
        src={post.coverImage || 'https://picsum.photos/seed/pc1/640/360'} 
        alt={post.title} 
        className="h-40 w-full object-cover" 
        loading="lazy"
      />
      <div className="p-4">
        <h3 className="text-base font-semibold text-gray-900 line-clamp-2 hover:text-gray-700 transition-colors">{post.title}</h3>
        <p className="mt-1 text-sm text-gray-600 line-clamp-2">{post.excerpt}</p>
        <div className="mt-3 text-xs text-gray-500">
          {formatDate(post.createdAt)} · {post.author?.name || 'Admin'}
        </div>
      </div>
    </Link>
  )
}

function Posts() {
  const { state, actions } = useApp()
  const { posts, popularPosts, latestPosts, isLoading, error } = state
  const [query, setQuery] = useState('')

  // Fetch data on component mount
  useEffect(() => {
    actions.fetchPosts({ isPublished: true })
    actions.fetchPopularPosts()
    actions.fetchLatestPosts()
  }, [])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return posts
    return posts.filter(p => 
      p.title.toLowerCase().includes(q) || 
      p.excerpt.toLowerCase().includes(q) || 
      (p.author?.name || 'Admin').toLowerCase().includes(q)
    )
  }, [query, posts])

  if (isLoading) {
    return (
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <LoadingSpinner size="lg" color="blue" />
      </section>
    )
  }

  if (error) {
    return (
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center text-red-600">
          <p>Failed to load posts: {error}</p>
        </div>
      </section>
    )
  }

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      <div className="mx-auto max-w-2xl text-center">
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">All Posts</h1>
        <p className="mt-2 text-gray-600">Browse tips, guides, and quick fixes.</p>
      </div>

      <div className="mt-8 max-w-2xl mx-auto">
        <div className="flex items-center gap-2 rounded-md border border-gray-300 bg-white px-3 py-2">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5 text-gray-400"><path fillRule="evenodd" d="M10.5 3.75a6.75 6.75 0 100 13.5 6.75 6.75 0 000-13.5zM2.25 10.5a8.25 8.25 0 1114.59 5.28l4.19 4.19a.75.75 0 11-1.06 1.06l-4.19-4.19A8.25 8.25 0 012.25 10.5z" clipRule="evenodd"/></svg>
          <input value={query} onChange={(e) => setQuery(e.target.value)} className="w-full bg-transparent outline-none text-sm" placeholder="Search posts..." />
        </div>
      </div>

      <div className="mt-12">
        <h2 className="text-xl font-semibold text-gray-900">Popular posts</h2>
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {popularPosts.map(post => <PostCard key={`pop-${post._id}`} post={post} />)}
        </div>
      </div>

      <div className="mt-12">
        <h2 className="text-xl font-semibold text-gray-900">Latest posts</h2>
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {latestPosts.map(post => <PostCard key={`lat-${post._id}`} post={post} />)}
        </div>
      </div>
    </section>
  )
}

export default Posts


