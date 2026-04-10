"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Monitor } from "lucide-react"

export function DpiCalculator() {
  const [w, setW] = useState(1920)
  const [h, setH] = useState(1080)
  const [size, setSize] = useState(24)

  const diagonal = Math.sqrt(w*w + h*h);
  const ppi = diagonal / size;

  return (
    <Card className="max-w-2xl mx-auto shadow-lg">
      <CardHeader>
        <div className="flex items-center gap-3 mb-2">
          <Monitor className="w-5 h-5 text-primary" />
          <CardTitle>PPI Calculator</CardTitle>
        </div>
        <CardDescription>Calculate the pixel density of your screen based on resolution and size.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-8">
        <div className="grid grid-cols-3 gap-4">
          <div className="space-y-2">
            <Label>Width (px)</Label>
            <Input type="number" value={w} onChange={(e) => setW(parseInt(e.target.value) || 0)} />
          </div>
          <div className="space-y-2">
            <Label>Height (px)</Label>
            <Input type="number" value={h} onChange={(e) => setH(parseInt(e.target.value) || 0)} />
          </div>
          <div className="space-y-2">
            <Label>Size (inch)</Label>
            <Input type="number" value={size} onChange={(e) => setSize(parseFloat(e.target.value) || 0)} />
          </div>
        </div>

        <div className="p-10 bg-primary/5 rounded-3xl border border-primary/20 text-center shadow-inner">
          <div className="text-xs font-bold uppercase text-muted-foreground mb-1 tracking-widest">Pixel Density</div>
          <div className="text-7xl font-black text-primary">{ppi.toFixed(1)}</div>
          <div className="text-lg font-bold text-muted-foreground mt-2">Pixels Per Inch</div>
        </div>
      </CardContent>
    </Card>
  )
}
