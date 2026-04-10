"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Check, Copy, RefreshCw, Fingerprint } from "lucide-react"

export function UuidGenerator() {
  const [uuids, setUuids] = useState<string[]>([])
  const [copied, setCopied] = useState<number | null>(null)

  const generate = (count = 1) => {
    const newUuids = Array.from({ length: count }, () => {
      return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
        const r = Math.random() * 16 | 0, v = c == 'x' ? r : (r & 0x3 | 0x8);
        return v.toString(16);
      });
    });
    setUuids(newUuids);
  }

  const handleCopy = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopied(index);
    setTimeout(() => setCopied(null), 2000);
  }

  return (
    <Card className="max-w-2xl mx-auto shadow-lg">
      <CardHeader>
        <div className="flex items-center gap-3 mb-2">
          <Fingerprint className="w-5 h-5 text-primary" />
          <CardTitle>UUID Generator</CardTitle>
        </div>
        <CardDescription>Generate unique v4 identifier strings for software development.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex gap-2">
          <Button onClick={() => generate(1)} className="flex-1">Generate Single</Button>
          <Button onClick={() => generate(5)} variant="secondary" className="flex-1">Generate 5</Button>
        </div>

        <div className="space-y-2">
          {uuids.length > 0 ? (
            uuids.map((uuid, idx) => (
              <div key={idx} className="flex items-center gap-2 p-3 bg-muted rounded-lg font-mono text-sm border group">
                <span className="flex-1 truncate">{uuid}</span>
                <Button size="icon" variant="ghost" onClick={() => handleCopy(uuid, idx)} className="h-8 w-8">
                  {copied === idx ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                </Button>
              </div>
            ))
          ) : (
            <div className="py-12 flex flex-col items-center justify-center text-muted-foreground opacity-50 space-y-2 border-2 border-dashed rounded-xl">
              <RefreshCw className="w-8 h-8" />
              <p>No UUIDs generated yet</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
