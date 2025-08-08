interface PokemonListItem {
  name: string
  url: string
}

interface PokemonDetails {
  id: number
  name: string
  sprites: {
    front_default: string
  }
  types: { type: { name: string } }[]
  stats: { stat: { name: string }; base_stat: number }[]
}

interface PokemonListResponse {
  count: number
  next: string | null
  previous: string | null
  results: PokemonListItem[]
}

interface DetailedPokemonListResponse {
  count: number
  next: string | null
  previous: string | null
  results: PokemonDetails[]
}

export async function fetchPokemonList(offset = 0, limit = 12): Promise<DetailedPokemonListResponse> {
  const response = await fetch(`https://pokeapi.co/api/v2/pokemon?offset=${offset}&limit=${limit}`)
  if (!response.ok) {
    throw new Error("Failed to fetch Pokemon list")
  }
  const data: PokemonListResponse = await response.json()

  const detailedResults = await Promise.all(
    data.results.map(async (pokemon) => {
      const detailResponse = await fetch(pokemon.url)
      if (!detailResponse.ok) {
        console.error(`Failed to fetch details for ${pokemon.name}`)
        return null // Or throw an error, depending on desired behavior
      }
      const details: PokemonDetails = await detailResponse.json()
      return {
        id: details.id,
        name: details.name,
        image: details.sprites.front_default,
        types: details.types,
        stats: details.stats,
      }
    }),
  )

  return {
    count: data.count,
    next: data.next,
    previous: data.previous,
    results: detailedResults.filter(Boolean) as PokemonDetails[], // Filter out any nulls from failed fetches
  }
}
