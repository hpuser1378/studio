"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Languages, Copy, Check } from "lucide-react"

export function LoremIpsum() {
  const [paragraphs, setParagraphs] = useState(3)
  const [text, setText] = useState("")
  const [copied, setCopied] = useState(false)

  const sentences = [
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    "Nulla facilisi. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae.",
    "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
    "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
    "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.",
    "At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum.",
    "Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus id quod maxime placeat facere."
  ]

  const generate = () => {
    let result = ""
    for (let i = 0; i < paragraphs; i++) {
      let p = ""
      for (let j = 0; j < 5; j++) {
        p += sentences[Math.floor(Math.random() * sentences.length)] + " "
      }
      result += p + "\n\n"
    }
    setText(result.trim())
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <Card className="max-w-4xl mx-auto shadow-lg">
      <CardHeader>
        <div className="flex items-center gap-3 mb-2">
          <Languages className="w-5 h-5 text-primary" />
          <CardTitle>Lorem Gen</CardTitle>
        </div>
        <CardDescription>Quick placeholder text for UI/UX design mockups.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4 bg-muted/20 p-6 rounded-2xl border">
          <Label>Number of Paragraphs: <span className="text-primary font-bold">{paragraphs}</span></Label>
          <Slider value={[paragraphs]} onValueChange={([v]) => setParagraphs(v)} min={1} max={20} step={1} />
          <Button onClick={generate} className="w-full">Generate Text</Button>
        </div>

        {text && (
          <div className="space-y-2">
            <div className="flex justify-between items-center px-1">
              <span className="text-xs font-bold uppercase text-muted-foreground">Generated Output</span>
              <Button variant="ghost" size="sm" onClick={handleCopy}>
                {copied ? <Check className="w-4 h-4 text-green-500 mr-2" /> : <Copy className="w-4 h-4 mr-2" />}
                Copy
              </Button>
            </div>
            <div className="p-6 bg-card border rounded-2xl text-sm leading-relaxed whitespace-pre-wrap min-h-[200px]">
              {text}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
