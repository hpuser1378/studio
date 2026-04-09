"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Type, Copy, Check } from "lucide-react"

export function TextFormatter() {
  const [text, setText] = useState("")
  const [copied, setCopied] = useState(false)

  const applyFormat = (type: string) => {
    let result = text
    switch (type) {
      case 'upper': result = text.toUpperCase(); break;
      case 'lower': result = text.toLowerCase(); break;
      case 'title': 
        result = text.toLowerCase().split(' ').map(s => s.charAt(0).toUpperCase() + s.substring(1)).join(' ');
        break;
      case 'sentence':
        result = text.toLowerCase().replace(/(^\w|\.\s+\w)/gm, s => s.toUpperCase());
        break;
      case 'camel':
        result = text.toLowerCase().replace(/[^a-zA-Z0-9]+(.)/g, (m, chr) => chr.toUpperCase());
        break;
      case 'snake':
        result = text.toLowerCase().replace(/\s+/g, '_');
        break;
      case 'kebab':
        result = text.toLowerCase().replace(/\s+/g, '-');
        break;
    }
    setText(result)
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <Card className="max-w-3xl mx-auto shadow-lg border-primary/10">
      <CardHeader>
        <div className="flex items-center gap-3 mb-2">
          <Type className="w-5 h-5 text-primary" />
          <CardTitle>Text Formatter</CardTitle>
        </div>
        <CardDescription>Instantly convert text between various naming conventions and cases.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Textarea 
            placeholder="Type or paste your text here..." 
            className="min-h-[200px]"
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
        </div>
        
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          <Button variant="outline" size="sm" onClick={() => applyFormat('upper')}>UPPERCASE</Button>
          <Button variant="outline" size="sm" onClick={() => applyFormat('lower')}>lowercase</Button>
          <Button variant="outline" size="sm" onClick={() => applyFormat('title')}>Title Case</Button>
          <Button variant="outline" size="sm" onClick={() => applyFormat('sentence')}>Sentence case</Button>
          <Button variant="outline" size="sm" onClick={() => applyFormat('camel')}>camelCase</Button>
          <Button variant="outline" size="sm" onClick={() => applyFormat('snake')}>snake_case</Button>
          <Button variant="outline" size="sm" onClick={() => applyFormat('kebab')}>kebab-case</Button>
          <Button variant="default" size="sm" onClick={handleCopy} className="bg-accent hover:bg-accent/90">
            {copied ? <Check className="w-4 h-4 mr-2" /> : <Copy className="w-4 h-4 mr-2" />}
            Copy result
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
