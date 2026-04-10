"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Undo2, RotateCw } from "lucide-react"

export function TextReverser() {
  const [text, setText] = useState("")

  const reverseChars = () => setText(text.split('').reverse().join(''))
  const reverseWords = () => setText(text.split(/\s+/).reverse().join(' '))
  const reverseLines = () => setText(text.split('\n').reverse().join('\n'))

  return (
    <Card className="max-w-4xl mx-auto shadow-lg">
      <CardHeader>
        <div className="flex items-center gap-3 mb-2">
          <Undo2 className="w-5 h-5 text-primary" />
          <CardTitle>Text Reverser</CardTitle>
        </div>
        <CardDescription>Flip your content backwards by character, word, or line.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Textarea 
          placeholder="Enter text to reverse..." 
          className="min-h-[250px]"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          <Button onClick={reverseChars} variant="outline">Reverse Characters</Button>
          <Button onClick={reverseWords} variant="outline">Reverse Words</Button>
          <Button onClick={reverseLines} variant="outline">Reverse Lines</Button>
        </div>
      </CardContent>
    </Card>
  )
}
