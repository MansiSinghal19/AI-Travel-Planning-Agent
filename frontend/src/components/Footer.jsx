function Footer() {
  return (
    <footer className="bg-forest p-8 text-center text-white">
      <p className="text-xl font-bold">WanderAI</p>
      <p className="mt-2">Plan your trip within your budget.</p>
      <p className="mt-4 text-sm opacity-70">
        © {new Date().getFullYear()} WanderAI. Prices are estimates.
      </p>
    </footer>
  )
}

export default Footer