import { useState } from 'react'
import { Search, Gamepad2, Star, Play } from 'lucide-react'

export default function ArcadeGamingWebsite() {
  const [search, setSearch] = useState('')
  const [selectedGame, setSelectedGame] = useState(null)

  const categories = ['Action', 'Racing', 'Puzzle', 'Sports', 'Adventure', 'Shooting']

  const games = Array.from({ length: 500 }, (_, i) => ({
    id: i + 1,
    name: `Arcade Game ${i + 1}`,
    category: categories[i % categories.length],
    rating: (4 + Math.random()).toFixed(1),
    image: `https://picsum.photos/seed/game${i}/400/250`,
    description: 'Fast-paced online browser game for fun and entertainment.',
    gameUrl: 'https://example.com'
  }))

  const filteredGames = games.filter((game) =>
    game.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-5 border-b border-zinc-800 bg-black sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <Gamepad2 className="w-8 h-8" />
          <h1 className="text-3xl font-bold">SHAM ARCADE</h1>
        </div>

        <div className="hidden md:flex gap-8 text-gray-300">
          <a href="#home" className="hover:text-white">Home</a>
          <a href="#games" className="hover:text-white">Games</a>
          <a href="#categories" className="hover:text-white">Categories</a>
        </div>
      </nav>

      {/* Hero */}
      <section
        id="home"
        className="relative h-[70vh] flex items-center justify-center text-center overflow-hidden"
      >
        <img
          src="https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=1600&auto=format&fit=crop"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
          alt="Gaming"
        />

        <div className="relative z-10 max-w-4xl px-6">
          <h2 className="text-6xl md:text-7xl font-extrabold leading-tight">
            Play 500+ Online Games
          </h2>

          <p className="mt-6 text-xl text-gray-300">
            Racing, Action, Puzzle, Adventure and many more browser games.
          </p>

          <div className="mt-10 flex items-center justify-center">
            <div className="flex items-center bg-zinc-900 border border-zinc-700 rounded-2xl overflow-hidden w-full max-w-xl">
              <Search className="ml-4 text-gray-400" />

              <input
                type="text"
                placeholder="Search games..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="bg-transparent px-4 py-4 w-full outline-none"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section id="categories" className="px-8 py-16">
        <h3 className="text-4xl font-bold mb-10 text-center">Popular Categories</h3>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5 max-w-6xl mx-auto">
          {categories.map((category) => (
            <div
              key={category}
              className="bg-zinc-900 border border-zinc-800 rounded-3xl py-8 text-center hover:border-white transition"
            >
              <Gamepad2 className="mx-auto mb-3" />
              <h4 className="font-semibold">{category}</h4>
            </div>
          ))}
        </div>
      </section>

      {/* Games Grid */}
      <section id="games" className="px-8 pb-20">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h3 className="text-4xl font-bold">All Games</h3>
            <p className="text-gray-400 mt-2">500+ browser games available</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredGames.map((game) => (
            <div
              key={game.id}
              className="bg-zinc-900 rounded-3xl overflow-hidden border border-zinc-800 hover:border-white transition group"
            >
              <div className="overflow-hidden relative">
                <img
                  src={game.image}
                  alt={game.name}
                  className="h-52 w-full object-cover group-hover:scale-105 transition duration-500"
                />

                <button
                  onClick={() => setSelectedGame(game)}
                  className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition"
                >
                  <div className="bg-white text-black rounded-full p-4">
                    <Play className="w-7 h-7 fill-black" />
                  </div>
                </button>
              </div>

              <div className="p-5">
                <div className="flex items-center justify-between">
                  <h4 className="text-xl font-semibold">{game.name}</h4>

                  <div className="flex items-center gap-1 text-yellow-400">
                    <Star className="w-4 h-4 fill-yellow-400" />
                    <span>{game.rating}</span>
                  </div>
                </div>

                <p className="text-gray-400 mt-3 text-sm">
                  {game.description}
                </p>

                <button
                  onClick={() => setSelectedGame(game)}
                  className="mt-5 w-full bg-white text-black py-3 rounded-2xl font-semibold hover:scale-[1.02] transition"
                >
                  Play Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Game Modal */}
      {selectedGame && (
        <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-4">
          <div className="bg-zinc-900 rounded-3xl w-full max-w-5xl border border-zinc-700 overflow-hidden">
            <div className="flex items-center justify-between p-5 border-b border-zinc-800">
              <h3 className="text-2xl font-bold">{selectedGame.name}</h3>

              <button
                onClick={() => setSelectedGame(null)}
                className="text-gray-400 hover:text-white text-xl"
              >
                ✕
              </button>
            </div>

            <div className="h-[70vh] flex items-center justify-center bg-black text-center px-6">
              <div>
                <Gamepad2 className="mx-auto w-20 h-20 mb-6 text-gray-400" />
                <h4 className="text-3xl font-bold mb-4">Game Integration Area</h4>
                <p className="text-gray-400 max-w-2xl">
                  Replace this section with real HTML5 games, Unity WebGL games, or iframe game embeds from gaming providers.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="border-t border-zinc-800 py-8 text-center text-gray-500">
        © 2026 SHAM ARCADE — 500+ Online Browser Games
      </footer>
    </div>
  )
}
