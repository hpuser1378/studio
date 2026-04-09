"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { FileText } from "lucide-react"

export function WordCounter() {
  const [text, setText] = useState("")

  const words = text.trim() ? text.trim().split(/\s+/).length : 0
  const chars = text.length
  const charsNoSpace = text.replace(/\s/g, "").length
  const lines = text.split("\n").filter(l => l !== "").length
  const readTime = Math.ceil(words / 200)

  return (
    <Card className="max-w-4xl mx-auto shadow-lg">
      <CardHeader>
        <div className="flex items-center gap-3 mb-2">
          <FileText className="w-5 h-5 text-primary" />
          <CardTitle>Linguist</CardTitle>
        </div>
        <CardDescription>Detailed statistics for your written content including read time estimates.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <Textarea 
          placeholder="Start typing or paste your content..." 
          className="min-h-[300px] resize-y"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <div className="bg-primary/5 p-4 rounded-xl text-center border border-primary/10">
            <div className="text-2xl font-bold text-primary">{words}</div>
            <div className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Words</div>
          </div>
          <div className="bg-accent/5 p-4 rounded-xl text-center border border-accent/10">
            <div className="text-2xl font-bold text-accent">{chars}</div>
            <div className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Chars</div>
          </div>
          <div className="bg-muted p-4 rounded-xl text-center border">
            <div className="text-2xl font-bold">{charsNoSpace}</div>
            <div className="text-xs text-muted-foreground font-medium uppercase tracking-wider">No Spaces</div>
          </div>
          <div className="bg-muted p-4 rounded-xl text-center border">
            <div className="text-2xl font-bold">{lines}</div>
            <div className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Lines</div>
          </div>
          <div className="bg-muted p-4 rounded-xl text-center border">
            <div className="text-2xl font-bold">{readTime}m</div>
            <div className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Read Time</div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
