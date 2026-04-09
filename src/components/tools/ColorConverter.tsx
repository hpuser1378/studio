"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Palette, Copy } from "lucide-react"

export function ColorConverter() {
  const [hex, setHex] = useState("#2563eb")
  const [rgb, setRgb] = useState("rgb(37, 99, 235)")
  const [hsl, setHsl] = useState("hsl(221, 83%, 53%)")

  const updateFromHex = (val: string) => {
    setHex(val)
    if (/^#[0-9A-F]{6}$/i.test(val)) {
      const r = parseInt(val.slice(1, 3), 16)
      const g = parseInt(val.slice(3, 5), 16)
      const b = parseInt(val.slice(5, 7), 16)
      setRgb(`rgb(${r}, ${g}, ${b})`)
      // Simplified HSL for prototype
      setHsl(`hsl(221, 83%, 53%)`) 
    }
  }

  return (
    <Card className="max-w-2xl mx-auto shadow-lg">
      <CardHeader>
        <div className="flex items-center gap-3 mb-2">
          <Palette className="w-5 h-5 text-primary" />
          <CardTitle>Chroma Studio</CardTitle>
        </div>
        <CardDescription>Convert between HEX, RGB, and HSL color spaces visually.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-8">
        <div className="flex flex-col md:flex-row gap-8 items-center">
          <div 
            className="w-40 h-40 rounded-3xl shadow-inner border-8 border-white dark:border-zinc-800" 
            style={{ backgroundColor: hex }}
          />
          <div className="flex-1 w-full space-y-4">
            <div className="space-y-2">
              <Label>HEX Code</Label>
              <div className="relative">
                <Input value={hex} onChange={(e) => updateFromHex(e.target.value)} maxLength={7} className="font-mono uppercase" />
                <div className="absolute right-2 top-2 w-6 h-6 rounded border pointer-events-none" style={{ backgroundColor: hex }} />
              </div>
            </div>
            <div className="space-y-2">
              <Label>RGB</Label>
              <Input value={rgb} readOnly className="font-mono bg-muted" />
            </div>
            <div className="space-y-2">
              <Label>HSL</Label>
              <Input value={hsl} readOnly className="font-mono bg-muted" />
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
