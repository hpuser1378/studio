"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Shuffle, Trash2 } from "lucide-react"

export function ListRandomizer() {
  const [text, setText] = useState("")

  const shuffle = () => {
    const lines = text.split('\n').filter(l => l.trim() !== "");
    for (let i = lines.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [lines[i], lines[j]] = [lines[j], lines[i]];
    }
    setText(lines.join('\n'));
  }

  return (
    <Card className="max-w-4xl mx-auto shadow-lg">
      <CardHeader>
        <div className="flex items-center gap-3 mb-2">
          <Shuffle className="w-5 h-5 text-primary" />
          <CardTitle>List Shuffler</CardTitle>
        </div>
        <CardDescription>Randomly reorder items in your list for selection or fairness.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Textarea 
          placeholder="Enter one item per line..." 
          className="min-h-[300px]"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <div className="flex gap-2">
          <Button onClick={shuffle} className="flex-1 h-12 text-lg"><Shuffle className="w-4 h-4 mr-2" /> Randomize List</Button>
          <Button variant="outline" size="icon" className="h-12 w-12" onClick={() => setText("")}><Trash2 className="w-4 h-4" /></Button>
        </div>
      </CardContent>
    </Card>
  )
}
