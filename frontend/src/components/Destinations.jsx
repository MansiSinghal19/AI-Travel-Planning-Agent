import jaipur from '../assets/jaipur.jpg'
import agra from '../assets/agra.jpg'
import rishikesh from '../assets/rishikesh.jpg'
import manali from '../assets/manali.jpg'
import goa from '../assets/goa.jpg'

const places = [
  { name: 'Jaipur', image: jaipur, text: 'Forts, palaces and bazaars.', best: 'Oct–Mar' },
  { name: 'Agra', image: agra, text: 'Home of the Taj Mahal.', best: 'Oct–Mar' },
  { name: 'Rishikesh', image: rishikesh, text: 'Ganga, yoga and rafting.', best: 'Sep–Apr' },
  { name: 'Manali', image: manali, text: 'Mountains, snow and adventure.', best: 'Oct–Jun' },
  { name: 'Goa', image: goa, text: 'Beaches, food and sunsets.', best: 'Nov–Feb' },
]

function Destinations() {
  return (
    <section id="destinations" className="mx-auto max-w-6xl p-6 py-16">
      <h2 className="mb-8 text-center text-3xl font-bold text-forest">Explore Destinations</h2>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {places.map((p) => (
          <article key={p.name} className="overflow-hidden rounded-2xl bg-white shadow transition hover:-translate-y-1 hover:shadow-lg">
            <img src={p.image} alt={p.name} className="h-48 w-full object-cover" />
            <div className="p-5">
              <h3 className="text-xl font-bold text-forest">{p.name}</h3>
              <p className="my-2">{p.text}</p>
              <p className="text-sm">Best time: {p.best}</p>
              <a href="#plan" className="mt-3 inline-block font-semibold text-forest">Plan a trip →</a>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Destinations