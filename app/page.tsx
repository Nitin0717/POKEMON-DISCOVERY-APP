"use client"

import { useEffect, useRef } from "react"
import { useInfiniteQuery } from "@tanstack/react-query"
import { fetchPokemonList } from "@/lib/api"
import { PokemonCard } from "@/components/pokemon-card"
import { usePokemonCollection } from "@/hooks/use-pokemon-collection"
import { Skeleton } from "@/components/ui/skeleton"

export default function PokemonDiscoveryPage() {
  const { addPokemon } = usePokemonCollection()
  const loader = useRef(null)

  const { data, fetchNextPage, hasNextPage, isFetchingNextPage, isLoading, isError, error } = useInfiniteQuery({
    queryKey: ["pokemonList"],
    queryFn: ({ pageParam = 0 }) => fetchPokemonList(pageParam, 12), // Fetch 12 Pokemon at a time
    getNextPageParam: (lastPage) => {
      if (lastPage.next) {
        const url = new URL(lastPage.next)
        const offset = url.searchParams.get("offset")
        return offset ? Number.parseInt(offset) : undefined
      }
      return undefined
    },
    initialPageParam: 0,
  })

  useEffect(() => {
    const options = {
      root: null,
      rootMargin: "20px",
      threshold: 1.0,
    }

    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && hasNextPage && !isFetchingNextPage) {
        fetchNextPage()
      }
    }, options)

    const currentLoader = loader.current
    if (currentLoader) {
      observer.observe(currentLoader)
    }

    return () => {
      if (currentLoader) {
        observer.unobserve(currentLoader)
      }
    }
  }, [hasNextPage, isFetchingNextPage, fetchNextPage])

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {Array.from({ length: 12 }).map((_, i) => (
          <Skeleton key={i} className="w-full h-[300px] rounded-lg" />
        ))}
      </div>
    )
  }

  if (isError) {
    return <div className="text-red-500">Error: {error?.message || "Failed to load Pokemon."}</div>
  }

  const allPokemon = data?.pages.flatMap((page) => page.results) || []

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {allPokemon.map((pokemon) => (
        <PokemonCard key={pokemon.id} pokemon={pokemon} onAdd={addPokemon} />
      ))}
      {isFetchingNextPage &&
        Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={`loading-${i}`} className="w-full h-[300px] rounded-lg" />
        ))}
      <div ref={loader} className="col-span-full h-10" />
    </div>
  )
}
