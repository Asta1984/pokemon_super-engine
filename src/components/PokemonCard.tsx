import { PokemonDetail } from '../stores/pokemonDetailStore';

interface PokemonCardProps {
  detail: PokemonDetail;
}

const typeColors: { [key: string]: { bg: string; text: string } } = {
  fire: { bg: 'bg-red-500', text: 'text-white' },
  water: { bg: 'bg-blue-500', text: 'text-white' },
  grass: { bg: 'bg-green-500', text: 'text-white' },
  electric: { bg: 'bg-yellow-400', text: 'text-gray-900' },
  ice: { bg: 'bg-cyan-400', text: 'text-gray-900' },
  fighting: { bg: 'bg-red-700', text: 'text-white' },
  poison: { bg: 'bg-purple-600', text: 'text-white' },
  ground: { bg: 'bg-amber-600', text: 'text-white' },
  flying: { bg: 'bg-indigo-400', text: 'text-white' },
  psychic: { bg: 'bg-pink-500', text: 'text-white' },
  bug: { bg: 'bg-lime-600', text: 'text-white' },
  rock: { bg: 'bg-gray-600', text: 'text-white' },
  ghost: { bg: 'bg-purple-800', text: 'text-white' },
  dragon: { bg: 'bg-indigo-700', text: 'text-white' },
  dark: { bg: 'bg-gray-800', text: 'text-white' },
  steel: { bg: 'bg-slate-500', text: 'text-white' },
  fairy: { bg: 'bg-pink-400', text: 'text-white' },
};

export function PokemonCard({ detail }: PokemonCardProps) {
  const imageUrl = detail.sprites.dream_world.front_default ||
    detail.sprites.official_artwork.front_default ||
    detail.sprites.default;

  const getTypeColor = (type: string) => {
    return typeColors[type.toLowerCase()] || { bg: 'bg-gray-400', text: 'text-white' };
  };

  const primaryType = detail.types[0]?.toLowerCase();
  const primaryColor = getTypeColor(primaryType);

  return (
    <div className={`rounded-2xl shadow-xl p-6 mb-6 transition-all duration-300 hover:shadow-2xl hover:scale-105 hover:-translate-y-1 cursor-pointer border-2 border-white backdrop-blur-sm group ${primaryColor.bg} bg-opacity-10`}>
      {/* Header with number */}
      <div className="flex justify-between items-start mb-4">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 capitalize mb-1">
            {detail.name}
          </h2>
          <p className="text-sm font-semibold text-gray-600">
            Pokédex #{detail.id}
          </p>
        </div>
        <div className={`${primaryColor.bg} ${primaryColor.text} rounded-full w-12 h-12 flex items-center justify-center font-bold text-sm`}>
          #{detail.id}
        </div>
      </div>

      {/* Image Container */}
      {imageUrl && (
        <div className="flex justify-center mb-6 bg-white rounded-xl p-4 shadow-inner">
          <img 
            src={imageUrl}
            alt={detail.name}
            className="h-40 w-40 object-contain group-hover:scale-110 transition-transform duration-300"
            loading="lazy"
          />
        </div>
      )}

      {/* Stats Grid */}
      <div className="space-y-3 mb-4">
        <div className="bg-white bg-opacity-60 rounded-lg p-3">
          <div className="flex justify-between items-center">
            <span className="font-bold text-gray-700">📏 Height:</span>
            <span className="font-semibold text-gray-900 text-lg">{detail.height * 10} cm</span>
          </div>
        </div>
        <div className="bg-white bg-opacity-60 rounded-lg p-3">
          <div className="flex justify-between items-center">
            <span className="font-bold text-gray-700">⚖️ Weight:</span>
            <span className="font-semibold text-gray-900 text-lg">{detail.weight / 10} kg</span>
          </div>
        </div>
      </div>

      {/* Abilities */}
      <div className="mb-4">
        <p className="font-bold text-gray-900 mb-2">✨ Abilities:</p>
        <p className="bg-white bg-opacity-60 rounded-lg p-3 text-sm text-gray-800">
          {detail.abilities.join(', ')}
        </p>
      </div>

      {/* Types */}
      <div>
        <p className="font-bold text-gray-900 mb-2">🏷️ Types:</p>
        <div className="flex gap-2 flex-wrap">
          {detail.types.map(type => {
            const colors = getTypeColor(type);
            return (
              <span 
                key={type}
                className={`${colors.bg} ${colors.text} px-4 py-2 rounded-full text-sm font-bold shadow-md hover:shadow-lg transition-shadow`}
              >
                {type}
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
}
