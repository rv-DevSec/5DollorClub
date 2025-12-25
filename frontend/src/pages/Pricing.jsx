import PricingCard from '../components/PricingCard.jsx'

function Pricing() {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
      <div className="mx-auto max-w-2xl text-center">
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">Pricing</h1>
        <p className="mt-3 text-gray-600">One flat fee. Zero hassle.</p>
      </div>
      <div className="mt-12">
        <PricingCard />
      </div>
    </section>
  )
}

export default Pricing



