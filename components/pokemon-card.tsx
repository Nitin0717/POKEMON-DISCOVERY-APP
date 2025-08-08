"use client"

import Image from "next/image"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plus, Minus } from "lucide-react"
import { Badge } from "@/components/ui/badge"

interface Pokemon {
  id: number
  name: string
  image: string
  types: { type: { name: string } }[]
  stats: { stat: { name: string }; base_stat: number }[]
}

interface PokemonCardProps {
  pokemon: Pokemon
  onAdd?: (pokemon: Pokemon) => void
  onRemove?: (id: number) => void
}

export function PokemonCard({ pokemon, onAdd, onRemove }: PokemonCardProps) {
  const getStat = (statName: string) => {
    const stat = pokemon.stats.find((s) => s.stat.name === statName)
    return stat ? stat.base_stat : "N/A"
  }

  return (
    <Card className="flex flex-col h-full">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="capitalize text-xl">{pokemon.name}</CardTitle>
        {onAdd && (
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onAdd(pokemon)}
            aria-label={`Add ${pokemon.name} to collection`}
          >
            <Plus className="h-5 w-5" />
          </Button>
        )}
        {onRemove && (
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onRemove(pokemon.id)}
            aria-label={`Remove ${pokemon.name} from collection`}
          >
            <Minus className="h-5 w-5" />
          </Button>
        )}
      </CardHeader>
      <CardContent className="flex-grow flex flex-col items-center justify-center p-4">
        <div className="relative w-32 h-32 mb-4">
          <Image
            src={pokemon.image || "/placeholder.svg?height=128&width=128&query=pokemon"}
            alt={pokemon.name}
            width={128}
            height={128}
            className="object-contain"
            priority
          />
        </div>
        <div className="flex flex-wrap justify-center gap-2 mb-4">
          {pokemon.types.map((typeInfo) => (
            <Badge key={typeInfo.type.name} variant="secondary" className="capitalize">
              {typeInfo.type.name}
            </Badge>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-2 text-sm w-full">
          <div className="font-medium">HP:</div>
          <div>{getStat("hp")}</div>
          <div className="font-medium">Attack:</div>
          <div>{getStat("attack")}</div>
          <div className="font-medium">Defense:</div>
          <div>{getStat("defense")}</div>
        </div>
      </CardContent>
      <CardFooter className="text-sm text-muted-foreground pt-0">#{pokemon.id.toString().padStart(3, "0")}</CardFooter>
    </Card>
  )
}
