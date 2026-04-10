"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Search, AlertCircle } from "lucide-react"

export function RegExTester() {
  const [regex, setRegex] = useState("[a-z]+")
  const [flags, setFlags] = useState("g")
  const [testString, setTestString] = useState("Hello 123 World")
  const [error, setError] = useState("")

  const getMatches = () => {
    setError("");
    if (!regex) return [];
    try {
      const re = new RegExp(regex, flags);
      return Array.from(testString.matchAll(re));
    } catch (e: any) {
      setError(e.message);
      return [];
    }
  }

  const matches = getMatches();

  return (
    <Card className="max-w-5xl mx-auto shadow-lg">
      <CardHeader>
        <div className="flex items-center gap-3 mb-2">
          <Search className="w-5 h-5 text-primary" />
          <CardTitle>RegEx Tester</CardTitle>
        </div>
        <CardDescription>Prototype and validate regular expressions against your data blocks.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex gap-4">
          <div className="flex-1 space-y-2">
            <Label>Expression</Label>
            <div className="flex items-center gap-2">
              <span className="text-muted-foreground">/</span>
              <Input value={regex} onChange={(e) => setRegex(e.target.value)} className="font-mono" />
              <span className="text-muted-foreground">/</span>
            </div>
          </div>
          <div className="w-24 space-y-2">
            <Label>Flags</Label>
            <Input value={flags} onChange={(e) => setFlags(e.target.value)} className="font-mono" placeholder="gim" />
          </div>
        </div>

        {error && <div className="p-3 bg-destructive/10 text-destructive text-xs rounded border border-destructive/20 flex gap-2"><AlertCircle className="w-4 h-4" /> {error}</div>}

        <div className="space-y-2">
          <Label>Test String</Label>
          <Textarea 
            value={testString} 
            onChange={(e) => setTestString(e.target.value)} 
            className="min-h-[150px] font-mono"
          />
        </div>

        <div className="space-y-2">
          <Label className="text-xs uppercase font-bold text-muted-foreground">Matches ({matches.length})</Label>
          <div className="p-4 bg-muted/30 rounded-xl border min-h-[100px] space-y-2">
            {matches.map((m, i) => (
              <div key={i} className="p-2 bg-primary/10 text-primary rounded border border-primary/20 text-xs font-mono">
                Match {i+1}: <span className="font-black">"{m[0]}"</span> at index {m.index}
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
