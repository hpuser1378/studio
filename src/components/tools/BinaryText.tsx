"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Binary, ArrowDownUp } from "lucide-react"

export function BinaryText() {
  const [input, setInput] = useState("")
  const [output, setOutput] = useState("")

  const toBinary = () => {
    const bin = input.split('').map(char => char.charCodeAt(0).toString(2).padStart(8, '0')).join(' ');
    setOutput(bin);
  }

  const fromBinary = () => {
    try {
      const text = input.split(' ').map(bin => String.fromCharCode(parseInt(bin, 2))).join('');
      setOutput(text);
    } catch (e) {
      setOutput("Invalid binary input");
    }
  }

  return (
    <Card className="max-w-4xl mx-auto shadow-lg">
      <CardHeader>
        <div className="flex items-center gap-3 mb-2">
          <Binary className="w-5 h-5 text-primary" />
          <CardTitle>Binary Text Converter</CardTitle>
        </div>
        <CardDescription>Convert between plain text and machine-readable binary strings.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <Textarea 
          placeholder="Enter text or binary (e.g. 01001000 01001001)..." 
          className="min-h-[150px] font-mono"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <div className="flex gap-2">
          <Button onClick={toBinary} className="flex-1">Text to Binary</Button>
          <Button onClick={fromBinary} variant="secondary" className="flex-1">Binary to Text</Button>
          <Button variant="outline" onClick={() => setInput(output)}><ArrowDownUp className="w-4 h-4" /></Button>
        </div>
        <div className="p-4 bg-muted rounded-xl min-h-[150px] font-mono text-sm break-all border overflow-y-auto">
          {output || <span className="opacity-50">Result will appear here...</span>}
        </div>
      </CardContent>
    </Card>
  )
}
