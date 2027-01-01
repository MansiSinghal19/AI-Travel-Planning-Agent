import heroImage from '../assets/hero.jpg'

function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[85vh] items-center justify-center bg-cover bg-center px-6 text-center text-white"
      style={{ backgroundImage: `url(${heroImage})` }}
    >
      <div className="absolute inset-0 bg-black/45"></div>

      <div className="relative max-w-3xl">
        <p className="mb-4 font-semibold text-gold">Your personal AI travel companion</p>
        <h1 className="text-4xl font-bold md:text-6xl">
          Your Next Adventure Starts with AI.
        </h1>
        <p className="mt-5 text-lg">
          Discover destinations, compare plans within your budget and plan memorable journeys.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <a href="#plan" className="rounded-full bg-gold px-6 py-3 font-semibold text-charcoal hover:opacity-90">
            Start Planning
          </a>
          <a href="#destinations" className="rounded-full border border-white px-6 py-3 font-semibold hover:bg-white/10">
            Explore Destinations
          </a>
        </div>
      </div>
    </section>
  )
}

export default Hero