"use client"

import { useState, useRef } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Scaling, ImagePlus, Download } from "lucide-react"

export function ImageResizer() {
  const [image, setImage] = useState<string | null>(null)
  const [width, setWidth] = useState(800)
  const [height, setHeight] = useState(600)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (ev) => {
        const img = new Image()
        img.onload = () => {
          setImage(ev.target?.result as string)
          setWidth(img.width)
          setHeight(img.height)
        }
        img.src = ev.target?.result as string
      }
      reader.readAsDataURL(file)
    }
  }

  const downloadResized = () => {
    const canvas = canvasRef.current
    if (!canvas || !image) return
    const ctx = canvas.getContext('2d')
    const img = new Image()
    img.onload = () => {
      canvas.width = width
      canvas.height = height
      ctx?.drawImage(img, 0, 0, width, height)
      const link = document.createElement('a')
      link.download = 'resized-image.png'
      link.href = canvas.toDataURL()
      link.click()
    }
    img.src = image
  }

  return (
    <Card className="max-w-4xl mx-auto shadow-lg">
      <CardHeader>
        <div className="flex items-center gap-3 mb-2">
          <Scaling className="w-5 h-5 text-primary" />
          <CardTitle>Asset Resizer</CardTitle>
        </div>
        <CardDescription>Adjust image dimensions locally without uploading to any server.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {!image ? (
          <div className="flex flex-col items-center justify-center border-2 border-dashed rounded-3xl p-16 bg-muted/10 group hover:border-primary/50 transition-colors">
            <ImagePlus className="w-16 h-16 text-muted-foreground mb-4 opacity-20 group-hover:opacity-100 transition-opacity" />
            <input type="file" onChange={handleFileChange} className="mb-4" accept="image/*" />
            <p className="text-sm text-muted-foreground">Select high-resolution visual assets</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Width (px)</Label>
                  <Input type="number" value={width} onChange={(e) => setWidth(parseInt(e.target.value) || 0)} />
                </div>
                <div className="space-y-2">
                  <Label>Height (px)</Label>
                  <Input type="number" value={height} onChange={(e) => setHeight(parseInt(e.target.value) || 0)} />
                </div>
              </div>
              <Button onClick={downloadResized} className="w-full h-12">
                <Download className="w-4 h-4 mr-2" /> Download Resized
              </Button>
              <Button variant="ghost" onClick={() => setImage(null)} className="w-full">Clear Image</Button>
            </div>
            <div className="p-4 bg-muted/50 rounded-2xl border flex flex-col items-center">
              <span className="text-[10px] font-bold uppercase text-muted-foreground mb-4 tracking-widest">Original Preview</span>
              <img src={image} alt="Preview" className="max-h-64 border shadow-xl rounded-lg" />
            </div>
          </div>
        )}
        <canvas ref={canvasRef} className="hidden" />
      </CardContent>
    </Card>
  )
}
