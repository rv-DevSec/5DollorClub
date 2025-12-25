import { useEffect } from 'react'
import { useApp } from '../context/AppContext'
import LoadingSpinner from './LoadingSpinner.jsx'

function TeamCard({ member }) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 text-center">
      <img 
        src={member.avatar || 'https://i.pravatar.cc/100?img=12'} 
        alt={member.name} 
        className="mx-auto h-16 w-16 rounded-full object-cover" 
        loading="lazy"
      />
      <h3 className="mt-4 font-semibold text-gray-900">{member.name}</h3>
      <p className="text-sm text-gray-600">{member.role}</p>
      {member.bio && (
        <p className="mt-2 text-xs text-gray-500 line-clamp-2">{member.bio}</p>
      )}
    </div>
  )
}

function TeamSection() {
  const { state, actions } = useApp()
  const { teamMembers, isLoading, error } = state

  // Fetch team members on component mount
  useEffect(() => {
    actions.fetchTeamMembers()
  }, [])
  return (
    <section id="team" className="bg-[#01020c] relative overflow-hidden">
      {/* decorative concentric circles */}
      <div className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full border border-white/10" aria-hidden="true" />
      <div className="pointer-events-none absolute left-24 -top-40 h-[28rem] w-[28rem] rounded-full border border-white/10" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-32 top-1/3 h-96 w-96 rounded-full border border-white/10" aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 relative">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white">Meet the team</h2>
          <p className="mt-3 text-gray-300">Friendly experts ready to help you 7 days a week.</p>
        </div>
        {isLoading ? (
          <div className="mt-10">
            <LoadingSpinner size="md" color="white" />
          </div>
        ) : error ? (
          <div className="mt-10 text-center text-red-400">
            <p>Failed to load team members: {error}</p>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-2 gap-6">
            {teamMembers.map((member) => (
              <div key={member._id} className="card-hover">
                <TeamCard member={member} />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

export default TeamSection


