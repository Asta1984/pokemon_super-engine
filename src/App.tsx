import { useState, useEffect } from 'react';
import usePokemonStore from './stores/store';
import PokemonList from './components/PokemonList';

export default function App() {
  const { generation, pokemons, fetchPokemons, loading } = usePokemonStore();
  const [selectedGen, setSelectedGen] = useState<number>(1);

  useEffect(() => {
    fetchPokemons(selectedGen);
  }, [selectedGen, fetchPokemons]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-blue-50">
      {/* Hero Header */}
      <div className="bg-gradient-to-r from-primary via-accent to-secondary text-white py-8 px-4 shadow-lg">
        <div className="container mx-auto">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-4xl">🔴</span>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
              Pokémon Super Engine
            </h1>
            <span className="text-4xl">⚡</span>
          </div>
          <p className="text-blue-50 text-lg mt-2 ml-1 font-medium">
            Explore and discover Pokémon across all generations
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto p-4 md:p-6">
        {/* Generation Selector */}
        <div className="mb-8 bg-white rounded-xl shadow-md p-6 border border-blue-100">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="w-full sm:w-auto">
              <label htmlFor="generation" className="block text-lg font-bold text-foreground mb-3">
                🎮 Select Generation:
              </label>
              <select
                id="generation"
                value={selectedGen}
                onChange={(e) => setSelectedGen(Number(e.target.value))}
                className="w-full sm:w-64 px-4 py-3 border-2 border-accent rounded-lg font-semibold text-base transition-all hover:border-primary focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none bg-white text-foreground cursor-pointer"
                disabled={loading}
              >
                {[...Array(9)].map((_, i) => (
                  <option key={i + 1} value={i + 1}>
                    Generation {i + 1}
                  </option>
                ))}
              </select>
            </div>

            {/* Stats Display */}
            <div className="bg-gradient-to-r from-secondary to-yellow-300 rounded-lg p-4 flex-1 sm:flex-none">
              <div className="text-foreground font-bold text-2xl mb-1">
                Generation {generation}
              </div>
              <div className="text-sm font-semibold text-foreground/80">
                {loading ? (
                  <span className="inline-block">🔄 Loading...</span>
                ) : (
                  <span>✨ {pokemons.length} Pokémon available</span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Pokemon List */}
        <PokemonList />
      </div>
    </div>
  );
}
