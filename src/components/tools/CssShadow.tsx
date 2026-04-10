"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Slider } from "@/components/ui/slider"
import { Label } from "@/components/ui/label"
import { Layers, Copy, Check } from "lucide-react"
import { Button } from "@/components/ui/button"

export function CssShadow() {
  const [x, setX] = useState(10)
  const [y, setY] = useState(10)
  const [blur, setBlur] = useState(20)
  const [spread, setSpread] = useState(0)
  const [opacity, setOpacity] = useState(20)
  const [copied, setCopied] = useState(false)

  const shadow = `${x}px ${y}px ${blur}px ${spread}px rgba(0,0,0,${opacity/100})`;

  const handleCopy = () => {
    navigator.clipboard.writeText(`box-shadow: ${shadow};`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <Card className="max-w-5xl mx-auto shadow-lg">
      <CardHeader>
        <div className="flex items-center gap-3 mb-2">
          <Layers className="w-5 h-5 text-primary" />
          <CardTitle>Shadow Maker</CardTitle>
        </div>
        <CardDescription>Visually customize CSS box shadows with live preview.</CardDescription>
      </CardHeader>
      <CardContent className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="space-y-6">
          <div className="space-y-3">
            <Label>Horizontal Offset: {x}px</Label>
            <Slider value={[x]} onValueChange={([v]) => setX(v)} min={-100} max={100} />
          </div>
          <div className="space-y-3">
            <Label>Vertical Offset: {y}px</Label>
            <Slider value={[y]} onValueChange={([v]) => setY(v)} min={-100} max={100} />
          </div>
          <div className="space-y-3">
            <Label>Blur Radius: {blur}px</Label>
            <Slider value={[blur]} onValueChange={([v]) => setBlur(v)} min={0} max={100} />
          </div>
          <div className="space-y-3">
            <Label>Spread Radius: {spread}px</Label>
            <Slider value={[spread]} onValueChange={([v]) => setSpread(v)} min={-50} max={50} />
          </div>
          <div className="space-y-3">
            <Label>Opacity: {opacity}%</Label>
            <Slider value={[opacity]} onValueChange={([v]) => setOpacity(v)} min={0} max={100} />
          </div>
        </div>

        <div className="flex flex-col items-center justify-center space-y-8">
          <div 
            className="w-48 h-48 bg-white dark:bg-zinc-800 rounded-3xl border border-border"
            style={{ boxShadow: shadow }}
          />
          <div className="w-full space-y-2">
            <div className="flex justify-between items-center px-1">
              <span className="text-[10px] font-bold uppercase text-muted-foreground tracking-widest">CSS Output</span>
              <Button size="sm" variant="ghost" onClick={handleCopy}>
                {copied ? <Check className="w-4 h-4 text-green-500 mr-2" /> : <Copy className="w-4 h-4 mr-2" />}
                Copy Code
              </Button>
            </div>
            <div className="p-4 bg-muted font-mono text-xs rounded-xl border border-border/50 text-center">
              box-shadow: {shadow};
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
