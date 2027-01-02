import { useState } from 'react'

const start = {
  from_location: 'Delhi', destination: 'Jaipur', travelers: 2, days: 3,
  travel_date: '', budget: 20000, stay: 'budget', transport: 'train',
  interests: [], food: 'vegetarian', trip_style: 'relaxed',
}

const selects = {
  destination: ['Jaipur', 'Agra', 'Rishikesh', 'Manali', 'Goa'],
  stay: ['budget', 'standard', 'comfortable'],
  transport: ['train', 'bus', 'flight'],
  food: ['vegetarian', 'non-vegetarian', 'vegan'],
  trip_style: ['relaxed', 'packed'],
}

const interests = ['adventure', 'exploration', 'food', 'history', 'nature', 'shopping', 'spiritual', 'wellness']
const box = 'mt-1 w-full rounded-lg border border-sage p-2'

function TripForm() {
  const [form, setForm] = useState(start)
  const [preview, setPreview] = useState(null)

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function toggle(item) {
    const list = form.interests.includes(item)
      ? form.interests.filter((i) => i !== item)
      : [...form.interests, item]
    setForm({ ...form, interests: list })
  }

  function handleSubmit(e) {
    e.preventDefault()
    setPreview({ ...form, travelers: Number(form.travelers), days: Number(form.days), budget: Number(form.budget) })
  }

  function input(name, label, type, extra) {
    return (
      <label className="capitalize">
        {label}
        <input className={box} name={name} type={type} value={form[name]} onChange={handleChange} required {...extra} />
      </label>
    )
  }

  return (
    <section id="plan" className="mx-auto max-w-4xl p-6 py-16">
      <h2 className="mb-6 text-center text-3xl font-bold text-forest">Plan your trip</h2>
      <form onSubmit={handleSubmit} className="grid gap-4 rounded-2xl bg-white p-6 shadow md:grid-cols-2">
        {input('from_location', 'From', 'text', { readOnly: true })}
        {input('travel_date', 'Travel date', 'date', { min: new Date().toISOString().slice(0, 10) })}
        {input('travelers', 'Travellers', 'number', { min: 1, max: 20 })}
        {input('days', 'Days', 'number', { min: 1, max: 30 })}
        {input('budget', 'Budget (₹)', 'number', { min: 1 })}

        {Object.entries(selects).map(([name, options]) => (
          <label key={name} className="capitalize">
            {name.replace('_', ' ')}
            <select className={box} name={name} value={form[name]} onChange={handleChange}>
              {options.map((o) => <option key={o}>{o}</option>)}
            </select>
          </label>
        ))}

        <div className="flex flex-wrap gap-2 md:col-span-2">
          {interests.map((i) => (
            <button type="button" key={i} onClick={() => toggle(i)}
              className={`rounded-full border border-forest px-4 py-1 capitalize ${form.interests.includes(i) ? 'bg-forest text-white' : ''}`}>
              {i}
            </button>
          ))}
        </div>

        <button className="rounded-full bg-gold py-3 font-semibold md:col-span-2">
          Generate My Travel Plan
        </button>
      </form>

      {preview && <pre className="mt-4 overflow-x-auto rounded-lg bg-white p-4">{JSON.stringify(preview, null, 2)}</pre>}
    </section>
  )
}

export default TripForm