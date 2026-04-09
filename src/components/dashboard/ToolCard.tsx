"use client"

import Link from "next/link"
import { Tool } from "@/lib/tools-data"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowUpRight, Star } from "lucide-react"
import { useState } from "react"
import { cn } from "@/lib/utils"

interface ToolCardProps {
  tool: Tool
}

export function ToolCard({ tool }: ToolCardProps) {
  const [isFavorite, setIsFavorite] = useState(false)
  const Icon = tool.icon

  return (
    <Link href={`/tools/${tool.slug}`} className="group block h-full">
      <Card className="h-full border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/5 relative overflow-hidden flex flex-col">
        <div className="absolute top-0 right-0 p-3 flex gap-2">
          <button 
            onClick={(e) => {
              e.preventDefault()
              setIsFavorite(!isFavorite)
            }}
            className={cn(
              "p-1.5 rounded-full bg-background/80 border transition-colors",
              isFavorite ? "text-yellow-500 border-yellow-200" : "text-muted-foreground border-border hover:text-yellow-500"
            )}
          >
            <Star className={cn("w-3.5 h-3.5", isFavorite && "fill-current")} />
          </button>
        </div>
        
        <CardHeader className="pt-8 pb-4">
          <div className={cn(
            "w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110",
            tool.category === 'AI' ? "bg-accent/10 text-accent" : "bg-primary/10 text-primary"
          )}>
            <Icon className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <h3 className="font-headline font-bold text-lg group-hover:text-primary transition-colors">{tool.name}</h3>
              <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 translate-y-1 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-300 text-primary" />
            </div>
            <Badge variant="secondary" className="text-[10px] uppercase tracking-wider font-bold h-5">
              {tool.category}
            </Badge>
          </div>
        </CardHeader>
        
        <CardContent className="flex-1">
          <p className="text-sm text-muted-foreground leading-relaxed">
            {tool.description}
          </p>
        </CardContent>
      </Card>
    </Link>
  )
}
