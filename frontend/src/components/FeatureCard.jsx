import { useState, useMemo } from 'react'

function FeatureCard({ title, description, icon }) {
  const [hovered, setHovered] = useState(false)
  const iconStyle = useMemo(() => ({
    left: hovered ? '50%' : '1.5rem',
    top: '1.5rem',
    transform: hovered ? 'translateX(-50%)' : 'translateX(0)',
    transition: 'left 420ms cubic-bezier(0.22, 1, 0.36, 1), transform 420ms cubic-bezier(0.22, 1, 0.36, 1)',
  }), [hovered])

  return (
    <div
      className="relative overflow-hidden rounded-xl border border-gray-200 bg-white p-6 shadow-sm card-hover"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* spacer to keep layout when icon becomes absolute */}
      <div className="h-10 mb-4" />
      {/* animated icon that moves to top-center on hover */}
      <div
        className="pointer-events-none absolute h-10 w-10 rounded-md bg-gray-900 text-white grid place-items-center"
        style={iconStyle}
      >
        {icon}
      </div>
      <h3 className="text-base font-semibold text-gray-900">{title}</h3>
      <p className="mt-2 text-sm text-gray-600">{description}</p>
    </div>
  )
}

export default FeatureCard


