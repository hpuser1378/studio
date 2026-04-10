"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Shuffle } from "lucide-react"

export function RandomNumber() {
  const [min, setMin] = useState(1)
  const [max, setMax] = useState(100)
  const [result, setResult] = useState<number | null>(null)

  const generate = () => {
    const val = Math.floor(Math.random() * (max - min + 1)) + min;
    setResult(val);
  }

  return (
    <Card className="max-w-xl mx-auto shadow-lg">
      <CardHeader>
        <div className="flex items-center gap-3 mb-2">
          <Shuffle className="w-5 h-5 text-primary" />
          <CardTitle>Random Number Generator</CardTitle>
        </div>
        <CardDescription>Generate a random number between your specified range.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-8 flex flex-col items-center">
        <div className="grid grid-cols-2 gap-4 w-full">
          <div className="space-y-2">
            <Label>Minimum</Label>
            <Input type="number" value={min} onChange={(e) => setMin(parseInt(e.target.value) || 0)} />
          </div>
          <div className="space-y-2">
            <Label>Maximum</Label>
            <Input type="number" value={max} onChange={(e) => setMax(parseInt(e.target.value) || 0)} />
          </div>
        </div>

        <div className="w-48 h-48 rounded-full bg-primary/10 border-8 border-background flex items-center justify-center shadow-xl mb-4 transition-all hover:scale-105">
          <div className="text-6xl font-black text-primary">{result ?? "?"}</div>
        </div>

        <Button onClick={generate} size="lg" className="w-full h-14 text-xl font-bold">Roll the Dice</Button>
      </CardContent>
    </Card>
  )
}
