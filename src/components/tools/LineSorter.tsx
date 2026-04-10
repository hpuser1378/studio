"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { ListOrdered, ArrowDownZA, ArrowUpAZ } from "lucide-react"

export function LineSorter() {
  const [text, setText] = useState("")

  const sort = (direction: 'asc' | 'desc') => {
    const lines = text.split('\n').filter(l => l.trim() !== "");
    lines.sort((a, b) => {
      const comparison = a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' });
      return direction === 'asc' ? comparison : -comparison;
    });
    setText(lines.join('\n'));
  }

  return (
    <Card className="max-w-4xl mx-auto shadow-lg">
      <CardHeader>
        <div className="flex items-center gap-3 mb-2">
          <ListOrdered className="w-5 h-5 text-primary" />
          <CardTitle>Line Sorter</CardTitle>
        </div>
        <CardDescription>Organize lists alphabetically or numerically by line.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Textarea 
          placeholder="Paste your lines here..." 
          className="min-h-[300px]"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <div className="flex gap-2">
          <Button onClick={() => sort('asc')} className="flex-1"><ArrowUpAZ className="w-4 h-4 mr-2" /> Sort Ascending</Button>
          <Button onClick={() => sort('desc')} variant="secondary" className="flex-1"><ArrowDownZA className="w-4 h-4 mr-2" /> Sort Descending</Button>
        </div>
      </CardContent>
    </Card>
  )
}
