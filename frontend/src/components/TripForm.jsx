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
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function toggle(item) {
    const list = form.interests.includes(item)
      ? form.interests.filter((i) => i !== item)
      : [...form.interests, item]
    setForm({ ...form, interests: list })
  }

    async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)
    setError('')
    setResult(null)
    try {
      const res = await fetch('http://127.0.0.1:8000/plan-trip', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, travelers: Number(form.travelers), days: Number(form.days), budget: Number(form.budget) }),
      })
      const data = await res.json()
      if (!res.ok) {
        throw new Error(typeof data.detail === 'string' ? data.detail : 'Please check your inputs')
      }
      setResult(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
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
                     {loading ? 'Planning...' : 'Generate My Travel Plan'}
        </button>
      </form>

            {error && <p className="mt-4 text-center text-red-600">{error}</p>}
      {result && (
        <div className="mt-8">
          <p className="mb-4 text-center">{result.budget_message}</p>
            <div className="mb-6 text-center">
            <h3 className="font-bold text-forest">Weather forecast</h3>
            {result.weather.length === 0 && <p>Forecast not available for these dates.</p>}
            {result.weather.map((w) => (
              <p key={w.date}>{w.date}: {w.min}°C to {w.max}°C, rain {w.rain}%</p>
            ))}
            <a className="text-sm underline" href="https://open-meteo.com/">Weather data by Open-Meteo.com</a>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {result.plans.map((p) => (
              <div key={p.plan_name} className="rounded-2xl bg-white p-5 shadow">
                <h3 className="font-bold text-forest">{p.plan_name}</h3>
                <p className="my-2 text-2xl font-bold">₹{p.estimated_budget}</p>
                <p className="capitalize">{p.stay} stay, {p.transport}</p>
                <p>{p.estimated_budget <= Number(form.budget) ? '✅ Within budget' : '⚠️ Over budget'}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  )
}

export default TripForm