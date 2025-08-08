"use client"

import type React from "react"

import { usePokemonCollection } from "@/hooks/use-pokemon-collection"
import { PokemonCard } from "@/components/pokemon-card"
import { useState } from "react"

export default function MyCollectionPage() {
  const { collection, removePokemon, reorderPokemon } = usePokemonCollection()
  const [draggingId, setDraggingId] = useState<number | null>(null)

  const handleDragStart = (e: React.DragEvent, id: number) => {
    setDraggingId(id)
    e.dataTransfer.effectAllowed = "move"
    e.dataTransfer.setData("text/plain", id.toString())
  }

  const handleDragOver = (e: React.DragEvent, id: number) => {
    e.preventDefault()
    if (draggingId === null || draggingId === id) return

    const draggedIndex = collection.findIndex((p) => p.id === draggingId)
    const targetIndex = collection.findIndex((p) => p.id === id)

    if (draggedIndex !== -1 && targetIndex !== -1) {
      const newCollection = [...collection]
      const [removed] = newCollection.splice(draggedIndex, 1)
      newCollection.splice(targetIndex, 0, removed)
    
    }
  }

  const handleDrop = (e: React.DragEvent, id: number) => {
    e.preventDefault()
    if (draggingId === null) return

    const draggedId = Number.parseInt(e.dataTransfer.getData("text/plain"))
    const targetId = id

    if (draggedId !== targetId) {
      reorderPokemon(draggedId, targetId)
    }
    setDraggingId(null)
  }

  const handleDragEnd = () => {
    setDraggingId(null)
  }

  if (collection.length === 0) {
    return (
      <div className="text-center text-muted-foreground py-10">
        Your collection is empty. Add some Pokemon from the discovery page!
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {collection.map((pokemon) => (
        <div
          key={pokemon.id}
          draggable
          onDragStart={(e) => handleDragStart(e, pokemon.id)}
          onDragOver={(e) => handleDragOver(e, pokemon.id)}
          onDrop={(e) => handleDrop(e, pokemon.id)}
          onDragEnd={handleDragEnd}
          className={`relative ${draggingId === pokemon.id ? "opacity-50" : ""}`}
        >
          <PokemonCard pokemon={pokemon} onRemove={removePokemon} />
        </div>
      ))}
    </div>
  )
}
