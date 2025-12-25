import { Link } from 'react-router-dom'

function PricingCard() {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm max-w-md mx-auto">
      <h3 className="text-2xl font-bold text-gray-900">Simple, transparent pricing</h3>
      <p className="mt-2 text-sm text-gray-600">Pay only when you need help.</p>
      <div className="mt-6 flex items-baseline gap-2">
        <span className="text-5xl font-extrabold text-gray-900">$5</span>
        <span className="text-gray-600">per issue</span>
      </div>
      <ul className="mt-6 space-y-2 text-sm text-gray-700">
        <li>• Instant remote support</li>
        <li>• Expert technicians</li>
        <li>• Secure sessions</li>
        <li>• No upsells, no subscriptions</li>
      </ul>
      <Link to="/register" className="mt-8 inline-flex w-full items-center justify-center rounded-md bg-gray-900 px-5 py-3 text-white hover:bg-gray-800">
        Get Help Now
      </Link>
    </div>
  )
}

export default PricingCard



