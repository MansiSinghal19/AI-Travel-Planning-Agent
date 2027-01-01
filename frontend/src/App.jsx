import Navbar from './components/Navbar'
function App() {
   return (
    <>
      <Navbar />
      <main id="home" className="min-h-screen flex flex-col items-center justify-center gap-4 p-6 text-center">
        <h1 className="text-4xl font-bold text-forest">WanderAI</h1>
        <p>Your Next Adventure Starts with AI.</p>
        <button className="rounded-full bg-gold px-6 py-3 font-semibold hover:opacity-90">
          Start Planning
        </button>
      </main>
    </>
  )
}

export default App