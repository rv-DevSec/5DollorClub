function HowItWorks() {
  const steps = [
    { title: 'Tell us the issue', desc: 'Describe your computer problem in a sentence or two.' },
    { title: 'Connect remotely', desc: 'Start a secure remote session with an expert technician.' },
    { title: 'Fixed for $5', desc: 'We resolve the issue. Simple, fast, and affordable.' },
  ]
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
      <div className="mx-auto max-w-2xl text-center">
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">How It Works</h1>
        <p className="mt-3 text-gray-600">Three simple steps to solve your tech problems.</p>
      </div>
      <ol className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6">
        {steps.map((s, i) => (
          <li key={s.title} className="rounded-xl border border-gray-200 bg-white p-6">
            <div className="h-9 w-9 rounded-full bg-gray-900 text-white grid place-items-center mb-4">{i + 1}</div>
            <h3 className="font-semibold text-gray-900">{s.title}</h3>
            <p className="mt-2 text-sm text-gray-600">{s.desc}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}

export default HowItWorks



