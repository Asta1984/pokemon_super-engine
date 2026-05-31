import React, { useEffect, useCallback } from 'react';
import usePokemonStore from '../stores/store';
import usePokemonDetailStore from '../stores/pokemonDetailStore';
import { PokemonCard } from './PokemonCard';
import LoaderOne from './ui/loader-one';

export default function PokemonList() {
  const { pokemons, generation } = usePokemonStore();
  const { details, loadMore, loading, reset } = usePokemonDetailStore();

  useEffect(() => {
    reset();
    if (pokemons.length > 0) {
      loadMore(pokemons);
    }
  }, [generation, pokemons, reset, loadMore]);

  const handleScroll = useCallback(
    (e: React.UIEvent<HTMLDivElement>) => {
      const { scrollTop, clientHeight, scrollHeight } = e.currentTarget;
      if (scrollHeight - scrollTop - clientHeight < 100 && !loading && pokemons.length > 0) {
        loadMore(pokemons);
      }
    },
    [loadMore, loading, pokemons]
  );

  return (
    <div 
      className="min-h-[70vh] max-h-[80vh] overflow-y-auto rounded-2xl border-4 border-primary/20 p-8 bg-gradient-to-b from-white to-blue-50 shadow-2xl"
      onScroll={handleScroll}
    >
      {details.length === 0 && !loading && (
        <div className="flex flex-col items-center justify-center h-full gap-4">
          <div className="text-6xl">🔍</div>
          <p className="text-foreground text-2xl font-bold">
            No Pokémon found yet!
          </p>
          <p className="text-muted-foreground text-lg">
            Select a generation to start exploring.
          </p>
        </div>
      )}
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {details.map((detail) => (
          <PokemonCard key={detail.name} detail={detail} />
        ))}
      </div>
      
      {loading && (
        <div className="flex flex-col items-center justify-center py-12 gap-4">
          <div className="animate-bounce">
            <LoaderOne />
          </div>
          <p className="text-foreground font-semibold">Loading more Pokémon...</p>
        </div>
      )}
    </div>
  );
}
