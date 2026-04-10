"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Percent } from "lucide-react"

export function PercentageCalculator() {
  const [val1, setVal1] = useState("10")
  const [val2, setVal2] = useState("100")

  const result1 = (parseFloat(val1) / 100) * parseFloat(val2)
  const result2 = (parseFloat(val1) / parseFloat(val2)) * 100

  return (
    <Card className="max-w-xl mx-auto shadow-lg">
      <CardHeader>
        <div className="flex items-center gap-3 mb-2">
          <Percent className="w-5 h-5 text-primary" />
          <CardTitle>Percent Pro</CardTitle>
        </div>
        <CardDescription>Simple and accurate percentage calculations for everyday needs.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-12">
        <div className="space-y-4 p-6 bg-muted/20 rounded-2xl border">
          <Label className="text-xs font-bold uppercase text-muted-foreground">What is X% of Y?</Label>
          <div className="flex items-center gap-2">
            <Input type="number" value={val1} onChange={(e) => setVal1(e.target.value)} className="w-24" />
            <span>% of</span>
            <Input type="number" value={val2} onChange={(e) => setVal2(e.target.value)} className="w-32" />
            <span className="font-bold">=</span>
            <div className="flex-1 px-3 py-2 bg-primary text-white font-bold rounded-lg text-center">
              {isNaN(result1) ? "0" : result1.toFixed(2)}
            </div>
          </div>
        </div>

        <div className="space-y-4 p-6 bg-muted/20 rounded-2xl border">
          <Label className="text-xs font-bold uppercase text-muted-foreground">X is what % of Y?</Label>
          <div className="flex items-center gap-2">
            <Input type="number" defaultValue="20" onChange={(e) => setVal1(e.target.value)} className="w-24" />
            <span>is what % of</span>
            <Input type="number" defaultValue="100" onChange={(e) => setVal2(e.target.value)} className="w-32" />
            <span className="font-bold">=</span>
            <div className="flex-1 px-3 py-2 bg-accent text-white font-bold rounded-lg text-center">
              {isNaN(result2) ? "0" : result2.toFixed(1)}%
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
