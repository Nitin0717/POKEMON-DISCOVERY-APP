"use client"

import { useState, useEffect, useCallback } from "react"

interface Pokemon {
  id: number
  name: string
  image: string
  types: { type: { name: string } }[]
  stats: { stat: { name: string }; base_stat: number }[]
}

const COLLECTION_STORAGE_KEY = "pokemonCollection"

export function usePokemonCollection() {
  const [collection, setCollection] = useState<Pokemon[]>([])

  useEffect(() => {
    if (typeof window !== "undefined") {
      const storedCollection = localStorage.getItem(COLLECTION_STORAGE_KEY)
      if (storedCollection) {
        setCollection(JSON.parse(storedCollection))
      }
    }
  }, [])


  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem(COLLECTION_STORAGE_KEY, JSON.stringify(collection))
    }
  }, [collection])

  const addPokemon = useCallback((pokemon: Pokemon) => {
    setCollection((prevCollection) => {
      if (!prevCollection.some((p) => p.id === pokemon.id)) {
        return [...prevCollection, pokemon]
      }
      return prevCollection
    })
  }, [])

  const removePokemon = useCallback((id: number) => {
    setCollection((prevCollection) => prevCollection.filter((p) => p.id !== id))
  }, [])

  const reorderPokemon = useCallback((draggedId: number, targetId: number) => {
    setCollection((prevCollection) => {
      const newCollection = [...prevCollection]
      const draggedIndex = newCollection.findIndex((p) => p.id === draggedId)
      const targetIndex = newCollection.findIndex((p) => p.id === targetId)

      if (draggedIndex === -1 || targetIndex === -1) {
        return prevCollection // Should not happen
      }

      const [removed] = newCollection.splice(draggedIndex, 1)
      newCollection.splice(targetIndex, 0, removed)
      return newCollection
    })
  }, [])

  return { collection, addPokemon, removePokemon, reorderPokemon }
}
