"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Code2, ArrowDownUp } from "lucide-react"

export function Base64Tools() {
  const [input, setInput] = useState("")
  const [output, setOutput] = useState("")

  const encode = () => {
    try {
      setOutput(btoa(input))
    } catch (e) {
      setOutput("Invalid input for Base64 encoding")
    }
  }

  const decode = () => {
    try {
      setOutput(atob(input))
    } catch (e) {
      setOutput("Invalid Base64 input")
    }
  }

  const swap = () => {
    setInput(output)
    setOutput("")
  }

  return (
    <Card className="max-w-4xl mx-auto shadow-lg">
      <CardHeader>
        <div className="flex items-center gap-3 mb-2">
          <Code2 className="w-5 h-5 text-primary" />
          <CardTitle>Data Coder</CardTitle>
        </div>
        <CardDescription>Professional Base64 encoding and decoding for text data.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <label className="text-sm font-semibold text-muted-foreground">Input</label>
          <Textarea 
            placeholder="Enter text or Base64 data..." 
            className="min-h-[150px]"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
        </div>

        <div className="flex gap-2">
          <Button onClick={encode} className="flex-1 bg-primary">Encode Base64</Button>
          <Button onClick={decode} className="flex-1 bg-accent">Decode Base64</Button>
          <Button variant="outline" size="icon" onClick={swap}><ArrowDownUp className="w-4 h-4" /></Button>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-semibold text-muted-foreground">Result</label>
          <div className="min-h-[150px] bg-muted p-4 rounded-xl font-mono text-sm break-all">
            {output || <span className="opacity-50">Output will appear here...</span>}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
