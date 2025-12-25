import HeroSection from '../components/HeroSection.jsx'
import FeatureCard from '../components/FeatureCard.jsx'
import TeamSection from '../components/TeamSection.jsx'
import ContactForm from '../components/ContactForm.jsx'
import BlogSection from '../components/BlogSection.jsx'

function Home() {
  return (
    <div>
      <HeroSection />
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          <div id="contact" className="scroll-mt-24">
            <ContactForm variant="embed" />
          </div>
          <div>
            <div className="max-w-2xl">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">Why choose 5 Dollar Club?</h2>
              <p className="mt-3 text-gray-600">Fast, friendly, and affordable remote tech support whenever you need it.</p>
            </div>
            <div className="mt-10 grid grid-cols-2 gap-6">
              <FeatureCard title="Instant Help" description="Get connected to a technician in minutes, not days." icon={<span>⚡</span>} />
              <FeatureCard title="Flat $5" description="Clear pricing. Pay per issue with no surprises." icon={<span>$</span>} />
              <FeatureCard title="Secure Remote" description="Encrypted remote sessions keep your data safe." icon={<span>🔒</span>} />
              <FeatureCard title="Friendly Experts" description="Human support that explains, not confuses." icon={<span>🤝</span>} />
            </div>
          </div>
        </div>
      </section>
      <TeamSection />
      <BlogSection />
    </div>
  )
}

export default Home


