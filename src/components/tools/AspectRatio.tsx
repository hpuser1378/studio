"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Scaling as RatioIcon, Link2 } from "lucide-react"

export function AspectRatio() {
  const [w1, setW1] = useState("1920")
  const [h1, setH1] = useState("1080")
  const [w2, setW2] = useState("1280")
  const [h2, setH2] = useState("720")

  const calculateH2 = (newW2: string) => {
    setW2(newW2)
    const val = (parseFloat(newW2) * parseFloat(h1)) / parseFloat(w1)
    setH2(isNaN(val) ? "" : Math.round(val).toString())
  }

  const calculateW2 = (newH2: string) => {
    setH2(newH2)
    const val = (parseFloat(newH2) * parseFloat(w1)) / parseFloat(h1)
    setW2(isNaN(val) ? "" : Math.round(val).toString())
  }

  return (
    <Card className="max-w-2xl mx-auto shadow-lg">
      <CardHeader>
        <div className="flex items-center gap-3 mb-2">
          <RatioIcon className="w-5 h-5 text-primary" />
          <CardTitle>Ratio Pro</CardTitle>
        </div>
        <CardDescription>Maintain proportional consistency across image and video assets.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-8">
        <div className="space-y-4">
          <Label className="text-xs font-bold uppercase text-muted-foreground">Original Dimensions</Label>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Width (W1)</Label>
              <Input type="number" value={w1} onChange={(e) => setW1(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label>Height (H1)</Label>
              <Input type="number" value={h1} onChange={(e) => setH1(e.target.value)} />
            </div>
          </div>
        </div>

        <div className="flex justify-center py-2 opacity-30">
          <Link2 className="w-6 h-6 rotate-45" />
        </div>

        <div className="space-y-4">
          <Label className="text-xs font-bold uppercase text-muted-foreground">New Dimensions</Label>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>New Width (W2)</Label>
              <Input type="number" value={w2} onChange={(e) => calculateH2(e.target.value)} className="border-primary/30" />
            </div>
            <div className="space-y-2">
              <Label>New Height (H2)</Label>
              <Input type="number" value={h2} onChange={(e) => calculateW2(e.target.value)} className="border-primary/30" />
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
