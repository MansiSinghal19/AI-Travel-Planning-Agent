import { useState } from 'react'
import { Compass, Menu, X } from 'lucide-react'

const links = [
  { label: 'Home', href: '#home' },
  { label: 'Plan Trip', href: '#plan' },
  { label: 'Destinations', href: '#destinations' },
  { label: 'About', href: '#about' },
]

function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-10 bg-white/90 shadow-sm">
      <nav className="mx-auto flex max-w-6xl items-center justify-between p-4">
        <a href="#home" className="flex items-center gap-2 text-xl font-bold text-forest">
          <Compass /> WanderAI
        </a>

        <div className="hidden gap-8 md:flex">
          {links.map((link) => (
            <a key={link.label} href={link.href} className="hover:text-forest">
              {link.label}
            </a>
          ))}
        </div>

        <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X /> : <Menu />}
        </button>
      </nav>

      {open && (
        <div className="flex flex-col gap-3 px-4 pb-4 md:hidden">
          {links.map((link) => (
            <a key={link.label} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  )
}

export default Navbar