"use client"

import { useState } from "react"
import { TOOLS } from "@/lib/tools-data"
import { ToolCard } from "@/components/dashboard/ToolCard"
import { Input } from "@/components/ui/input"
import { Search, SlidersHorizontal, LayoutGrid, List, Sparkles, RefreshCw } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Dashboard() {
  const [search, setSearch] = useState("")

  const filteredTools = TOOLS.filter(tool => 
    tool.name.toLowerCase().includes(search.toLowerCase()) ||
    tool.description.toLowerCase().includes(search.toLowerCase()) ||
    tool.category.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-1.5">
          <h1 className="text-3xl font-bold tracking-tight">Tool Directory</h1>
          <p className="text-muted-foreground">Discover and launch professional productivity tools instantly.</p>
        </div>
        
        <div className="flex items-center gap-2">
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Filter by name or category..." 
              className="pl-10 h-11 bg-card border-border/50 focus-visible:ring-primary shadow-sm"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <Button variant="outline" size="icon" className="h-11 w-11 shrink-0">
            <SlidersHorizontal className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="flex items-center justify-between border-b pb-4">
        <div className="flex items-center gap-4 text-sm">
          <span className="font-semibold text-primary">{filteredTools.length} Tools available</span>
          <span className="text-muted-foreground">|</span>
          <button className="text-muted-foreground hover:text-foreground transition-colors">Most Popular</button>
          <button className="text-muted-foreground hover:text-foreground transition-colors">Recently Added</button>
        </div>
        <div className="hidden sm:flex items-center gap-1 border rounded-lg p-1">
          <Button variant="ghost" size="sm" className="h-8 w-8 p-0 bg-muted">
            <LayoutGrid className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
            <List className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {filteredTools.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredTools.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      ) : (
        <div className="py-24 flex flex-col items-center justify-center text-center space-y-4">
          <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center">
            <Search className="w-8 h-8 text-muted-foreground" />
          </div>
          <div className="space-y-1">
            <h3 className="text-xl font-bold">No tools found</h3>
            <p className="text-muted-foreground max-w-xs">Try adjusting your search or filters to find what you're looking for.</p>
          </div>
          <Button variant="link" onClick={() => setSearch("")} className="text-primary font-semibold">Clear search</Button>
        </div>
      )}

      {/* Recommended Section */}
      <div className="pt-12 border-t space-y-6">
        <h2 className="text-2xl font-bold">Recommended for you</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="group relative h-48 rounded-2xl overflow-hidden border bg-gradient-to-br from-primary/5 to-accent/5 p-8 flex flex-col justify-end hover:shadow-lg transition-all duration-500 cursor-pointer">
            <div className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm border flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-primary" />
            </div>
            <div className="space-y-2">
              <h4 className="text-lg font-bold group-hover:text-primary transition-colors">Master the AI Enhancer</h4>
              <p className="text-sm text-muted-foreground max-w-sm">Learn how to get the best rephrasing results using our new generative models.</p>
            </div>
          </div>
          <div className="group relative h-48 rounded-2xl overflow-hidden border bg-gradient-to-br from-accent/5 to-primary/5 p-8 flex flex-col justify-end hover:shadow-lg transition-all duration-500 cursor-pointer">
            <div className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm border flex items-center justify-center">
              <RefreshCw className="w-6 h-6 text-accent" />
            </div>
            <div className="space-y-2">
              <h4 className="text-lg font-bold group-hover:text-accent transition-colors">Custom Unit Systems</h4>
              <p className="text-sm text-muted-foreground max-w-sm">SmartTools Pro now supports user-defined conversion sets for niche industries.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
