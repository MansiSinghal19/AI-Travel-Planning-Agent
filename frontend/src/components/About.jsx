import { Sparkles, Wallet, Clock } from 'lucide-react'

const features = [
  { Icon: Sparkles, title: 'Made for you', text: 'Plans based on your interests and travel style.' },
  { Icon: Wallet, title: 'Budget friendly', text: 'Compare three plans against your budget.' },
  { Icon: Clock, title: 'Saves time', text: 'See estimated costs in one place.' },
]

function About() {
  return (
    <section id="about" className="mx-auto max-w-5xl p-6 py-16 text-center">
      <h2 className="mb-8 text-3xl font-bold text-forest">Why WanderAI?</h2>
      <div className="grid gap-8 md:grid-cols-3">
        {features.map(({ Icon, title, text }) => (
          <div key={title}>
            <Icon className="mx-auto mb-3 text-gold" size={36} />
            <h3 className="font-bold">{title}</h3>
            <p className="mt-1">{text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default About