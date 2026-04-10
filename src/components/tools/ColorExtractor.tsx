"use client"

import { useState, useRef } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Pipette, ImagePlus } from "lucide-react"

export function ColorExtractor() {
  const [colors, setColors] = useState<string[]>([])
  const [image, setImage] = useState<string | null>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (ev) => {
        setImage(ev.target?.result as string)
        extractColors(ev.target?.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const extractColors = (src: string) => {
    const img = new Image()
    img.onload = () => {
      const canvas = canvasRef.current
      if (!canvas) return
      const ctx = canvas.getContext('2d')
      canvas.width = 100
      canvas.height = 100
      ctx?.drawImage(img, 0, 0, 100, 100)
      
      const data = ctx?.getImageData(0, 0, 100, 100).data
      if (!data) return
      
      const palette = new Set<string>()
      for (let i = 0; i < data.length; i += 400) { // Sample every 100 pixels
        const r = data[i], g = data[i+1], b = data[i+2]
        palette.add(`rgb(${r},${g},${b})`)
        if (palette.size >= 8) break
      }
      setColors(Array.from(palette))
    }
    img.src = src
  }

  return (
    <Card className="max-w-4xl mx-auto shadow-lg">
      <CardHeader>
        <div className="flex items-center gap-3 mb-2">
          <Pipette className="w-5 h-5 text-primary" />
          <CardTitle>Chroma Extractor</CardTitle>
        </div>
        <CardDescription>Extract the dominant color palette from any photographic asset.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {!image ? (
          <div className="flex flex-col items-center justify-center border-2 border-dashed rounded-3xl p-16 bg-muted/10">
            <input type="file" onChange={handleFileChange} accept="image/*" />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <img src={image} alt="Target" className="max-h-64 rounded-xl border mx-auto" />
            <div className="grid grid-cols-2 gap-4">
              {colors.map((c, i) => (
                <div key={i} className="p-4 rounded-xl border flex flex-col items-center gap-2">
                  <div className="w-full h-12 rounded-lg border" style={{ backgroundColor: c }} />
                  <code className="text-xs font-bold text-muted-foreground uppercase">{c}</code>
                </div>
              ))}
            </div>
          </div>
        )}
        <canvas ref={canvasRef} className="hidden" />
      </CardContent>
    </Card>
  )
}
