"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { FileJson, Copy, Check, FileDown } from "lucide-react"

export function JsonFormatter() {
  const [input, setInput] = useState("")
  const [error, setError] = useState("")
  const [copied, setCopied] = useState(false)

  const format = (space = 2) => {
    setError("")
    try {
      if (!input.trim()) return
      const obj = JSON.parse(input)
      setInput(JSON.stringify(obj, null, space))
    } catch (e: any) {
      setError(e.message)
    }
  }

  const minify = () => {
    setError("")
    try {
      if (!input.trim()) return
      const obj = JSON.parse(input)
      setInput(JSON.stringify(obj))
    } catch (e: any) {
      setError(e.message)
    }
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(input)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <Card className="max-w-4xl mx-auto shadow-lg">
      <CardHeader>
        <div className="flex items-center gap-3 mb-2">
          <FileJson className="w-5 h-5 text-primary" />
          <CardTitle>JSON Beautifier</CardTitle>
        </div>
        <CardDescription>Beautify, minify, and validate JSON data instantly.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Textarea 
          placeholder='Paste your JSON here (e.g., {"key": "value"})'
          className="min-h-[400px] font-mono text-sm"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        
        {error && <div className="p-3 bg-destructive/10 text-destructive text-sm rounded-lg border border-destructive/20 font-mono">Error: {error}</div>}

        <div className="flex flex-wrap gap-2">
          <Button variant="default" onClick={() => format(2)}>Format (2 spaces)</Button>
          <Button variant="outline" onClick={() => format(4)}>Format (4 spaces)</Button>
          <Button variant="secondary" onClick={minify}>Minify</Button>
          <Button variant="ghost" className="ml-auto" onClick={handleCopy}>
            {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
