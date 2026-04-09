"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Link as LinkIcon, Lock, Unlock } from "lucide-react"

export function UrlTools() {
  const [input, setInput] = useState("")
  const [output, setOutput] = useState("")

  const encode = () => {
    try {
      setOutput(encodeURIComponent(input))
    } catch (e) {
      setOutput("Error encoding URL")
    }
  }

  const decode = () => {
    try {
      setOutput(decodeURIComponent(input))
    } catch (e) {
      setOutput("Error decoding URL")
    }
  }

  return (
    <Card className="max-w-4xl mx-auto shadow-lg">
      <CardHeader>
        <div className="flex items-center gap-3 mb-2">
          <LinkIcon className="w-5 h-5 text-primary" />
          <CardTitle>URL Encoder/Decoder</CardTitle>
        </div>
        <CardDescription>Encode or decode URL components safely for web usage.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <Textarea 
          placeholder="Paste URL or text here..." 
          className="min-h-[150px]"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <div className="flex gap-2">
          <Button onClick={encode} className="flex-1"><Lock className="w-4 h-4 mr-2" /> Encode</Button>
          <Button onClick={decode} className="flex-1" variant="secondary"><Unlock className="w-4 h-4 mr-2" /> Decode</Button>
        </div>
        <div className="p-4 bg-muted rounded-xl break-all min-h-[100px] font-mono text-sm border">
          {output || <span className="opacity-50">Result will appear here...</span>}
        </div>
      </CardContent>
    </Card>
  )
}
