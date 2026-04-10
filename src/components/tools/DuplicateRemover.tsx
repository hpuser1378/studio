"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Search, Trash2 } from "lucide-react"

export function DuplicateRemover() {
  const [text, setText] = useState("")
  const [stats, setStats] = useState({ original: 0, cleaned: 0 })

  const process = () => {
    const lines = text.split('\n');
    const unique = Array.from(new Set(lines.map(l => l.trim()).filter(l => l !== "")));
    setStats({ original: lines.length, cleaned: unique.length });
    setText(unique.join('\n'));
  }

  return (
    <Card className="max-w-4xl mx-auto shadow-lg">
      <CardHeader>
        <div className="flex items-center gap-3 mb-2">
          <Search className="w-5 h-5 text-primary" />
          <CardTitle>Duplicate Remover</CardTitle>
        </div>
        <CardDescription>Clean lists and data by removing repeated lines instantly.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Textarea 
          placeholder="Paste your data with duplicates here..." 
          className="min-h-[300px]"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-2">
          <div className="flex gap-4 text-sm font-bold uppercase tracking-widest text-muted-foreground">
            <div>Original: <span className="text-primary">{stats.original}</span></div>
            <div>Unique: <span className="text-accent">{stats.cleaned}</span></div>
          </div>
          <Button onClick={process} className="w-full sm:w-auto bg-accent hover:bg-accent/90"><Trash2 className="w-4 h-4 mr-2" /> Remove Duplicates</Button>
        </div>
      </CardContent>
    </Card>
  )
}
