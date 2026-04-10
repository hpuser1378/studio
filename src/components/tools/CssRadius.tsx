"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Slider } from "@/components/ui/slider"
import { Label } from "@/components/ui/label"
import { Box, Copy, Check } from "lucide-react"
import { Button } from "@/components/ui/button"

export function CssRadius() {
  const [tl, setTl] = useState(20)
  const [tr, setTr] = useState(20)
  const [bl, setBl] = useState(20)
  const [br, setBr] = useState(20)
  const [copied, setCopied] = useState(false)

  const radius = `${tl}px ${tr}px ${br}px ${bl}px`;

  const handleCopy = () => {
    navigator.clipboard.writeText(`border-radius: ${radius};`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <Card className="max-w-4xl mx-auto shadow-lg">
      <CardHeader>
        <div className="flex items-center gap-3 mb-2">
          <Box className="w-5 h-5 text-primary" />
          <CardTitle>Radius Maker</CardTitle>
        </div>
        <CardDescription>Design perfectly rounded UI elements with fine-tuned corner control.</CardDescription>
      </CardHeader>
      <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-12 p-8">
        <div className="grid grid-cols-2 gap-6">
          <div className="space-y-3">
            <Label>Top Left: {tl}px</Label>
            <Slider value={[tl]} onValueChange={([v]) => setTl(v)} min={0} max={200} />
          </div>
          <div className="space-y-3">
            <Label>Top Right: {tr}px</Label>
            <Slider value={[tr]} onValueChange={([v]) => setTr(v)} min={0} max={200} />
          </div>
          <div className="space-y-3">
            <Label>Bottom Left: {bl}px</Label>
            <Slider value={[bl]} onValueChange={([v]) => setBl(v)} min={0} max={200} />
          </div>
          <div className="space-y-3">
            <Label>Bottom Right: {br}px</Label>
            <Slider value={[br]} onValueChange={([v]) => setBr(v)} min={0} max={200} />
          </div>
        </div>

        <div className="flex flex-col items-center justify-center space-y-6">
          <div 
            className="w-48 h-48 bg-primary border-4 border-white shadow-xl"
            style={{ borderRadius: radius }}
          />
          <div className="w-full p-4 bg-muted font-mono text-xs rounded-xl border flex justify-between items-center">
            <code>border-radius: {radius};</code>
            <Button size="icon" variant="ghost" onClick={handleCopy}>
              {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
