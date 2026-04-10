"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Code2, ArrowDownUp } from "lucide-react"

export function HtmlEntities() {
  const [input, setInput] = useState("")
  const [output, setOutput] = useState("")

  const encode = () => {
    const div = document.createElement('div');
    div.textContent = input;
    setOutput(div.innerHTML);
  }

  const decode = () => {
    const div = document.createElement('div');
    div.innerHTML = input;
    setOutput(div.textContent || "");
  }

  return (
    <Card className="max-w-4xl mx-auto shadow-lg">
      <CardHeader>
        <div className="flex items-center gap-3 mb-2">
          <Code2 className="w-5 h-5 text-primary" />
          <CardTitle>HTML Entities Coder</CardTitle>
        </div>
        <CardDescription>Safely encode special characters for HTML or decode entities back to text.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <Textarea 
          placeholder="Enter text or HTML entities..." 
          className="min-h-[150px] font-mono"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />

        <div className="flex gap-2">
          <Button onClick={encode} className="flex-1">Encode Entities</Button>
          <Button onClick={decode} variant="secondary" className="flex-1">Decode Entities</Button>
          <Button variant="outline" onClick={() => setInput(output)}><ArrowDownUp className="w-4 h-4" /></Button>
        </div>

        <div className="p-4 bg-muted rounded-xl min-h-[150px] font-mono text-sm break-all border overflow-y-auto">
          {output || <span className="opacity-50">Output will appear here...</span>}
        </div>
      </CardContent>
    </Card>
  )
}
