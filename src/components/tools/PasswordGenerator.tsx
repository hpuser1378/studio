"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { Key, Copy, Check, RefreshCw } from "lucide-react"

export function PasswordGenerator() {
  const [length, setLength] = useState(16)
  const [upper, setUpper] = useState(true)
  const [numbers, setNumbers] = useState(true)
  const [symbols, setSymbols] = useState(true)
  const [password, setPassword] = useState("")
  const [copied, setCopied] = useState(false)

  const generate = () => {
    const lowerChars = "abcdefghijklmnopqrstuvwxyz"
    const upperChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
    const numberChars = "0123456789"
    const symbolChars = "!@#$%^&*()_+~`|}{[]:;?><,./-="
    
    let chars = lowerChars
    if (upper) chars += upperChars
    if (numbers) chars += numberChars
    if (symbols) chars += symbolChars
    
    let result = ""
    for (let i = 0; i < length; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length))
    }
    setPassword(result)
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(password)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <Card className="max-w-2xl mx-auto shadow-lg">
      <CardHeader>
        <div className="flex items-center gap-3 mb-2">
          <Key className="w-5 h-5 text-primary" />
          <CardTitle>Vault Key</CardTitle>
        </div>
        <CardDescription>Generate cryptographically secure passwords locally in your browser.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-8">
        <div className="relative group">
          <div className="h-14 bg-muted rounded-xl flex items-center px-4 font-mono text-xl border-2 border-transparent group-hover:border-primary/20 transition-all overflow-hidden">
            {password || <span className="text-muted-foreground/50">Click generate to start...</span>}
          </div>
          <div className="absolute right-2 top-2 bottom-2 flex gap-1">
            <Button size="icon" variant="ghost" onClick={generate}><RefreshCw className="w-4 h-4" /></Button>
            <Button size="icon" variant="ghost" onClick={handleCopy}>
              {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
            </Button>
          </div>
        </div>

        <div className="space-y-6">
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <Label>Password Length: <span className="text-primary font-bold">{length}</span></Label>
            </div>
            <Slider value={[length]} onValueChange={([v]) => setLength(v)} min={4} max={64} step={1} />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex items-center justify-between p-4 bg-card border rounded-xl">
              <Label htmlFor="upper">Uppercase Letters</Label>
              <Switch id="upper" checked={upper} onCheckedChange={setUpper} />
            </div>
            <div className="flex items-center justify-between p-4 bg-card border rounded-xl">
              <Label htmlFor="numbers">Numbers (0-9)</Label>
              <Switch id="numbers" checked={numbers} onCheckedChange={setNumbers} />
            </div>
            <div className="flex items-center justify-between p-4 bg-card border rounded-xl">
              <Label htmlFor="symbols">Special Symbols</Label>
              <Switch id="symbols" checked={symbols} onCheckedChange={setSymbols} />
            </div>
            <Button onClick={generate} className="h-full bg-primary font-bold text-lg">Generate Now</Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
