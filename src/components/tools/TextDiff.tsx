"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { GitCompare } from "lucide-react"

export function TextDiff() {
  const [text1, setText1] = useState("")
  const [text2, setText2] = useState("")

  const getDiff = () => {
    const words1 = text1.split(/\s+/)
    const words2 = text2.split(/\s+/)
    
    return words2.map((word, i) => {
      const match = words1[i] === word
      return (
        <span key={i} className={match ? "text-foreground" : "bg-green-500/20 text-green-600 px-1 rounded mx-0.5"}>
          {word}{" "}
        </span>
      )
    })
  }

  return (
    <Card className="max-w-6xl mx-auto shadow-xl">
      <CardHeader>
        <div className="flex items-center gap-3 mb-2">
          <GitCompare className="w-5 h-5 text-primary" />
          <CardTitle>Text Comparison</CardTitle>
        </div>
        <CardDescription>Analyze two blocks of text to find additions or differences.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase text-muted-foreground">Original Text</label>
            <Textarea 
              placeholder="Paste original text here..." 
              className="min-h-[200px] resize-none"
              value={text1}
              onChange={(e) => setText1(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase text-muted-foreground">Modified Text</label>
            <Textarea 
              placeholder="Paste modified text here..." 
              className="min-h-[200px] resize-none"
              value={text2}
              onChange={(e) => setText2(e.target.value)}
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-bold uppercase text-muted-foreground">Visual Diff</label>
          <div className="p-6 bg-muted/30 border rounded-2xl min-h-[150px] font-mono text-sm leading-relaxed">
            {text2 ? getDiff() : <span className="opacity-30 italic">Comparison results will appear here...</span>}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
