"use client"

import { useState, useRef } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { Label } from "@/components/ui/label"
import { Crop, ImagePlus, Download } from "lucide-react"

export function ImageCropper() {
  const [image, setImage] = useState<string | null>(null)
  const [crop, setCrop] = useState({ x: 0, y: 0, w: 200, h: 200 })
  const [imgDim, setImgDim] = useState({ w: 0, h: 0 })
  const canvasRef = useRef<HTMLCanvasElement>(null)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (ev) => {
        const img = new Image()
        img.onload = () => {
          setImage(ev.target?.result as string)
          setImgDim({ w: img.width, h: img.height })
          setCrop({ x: 0, y: 0, w: Math.min(200, img.width), h: Math.min(200, img.height) })
        }
        img.src = ev.target?.result as string
      }
      reader.readAsDataURL(file)
    }
  }

  const downloadCrop = () => {
    const canvas = canvasRef.current
    if (!canvas || !image) return
    const ctx = canvas.getContext('2d')
    const img = new Image()
    img.onload = () => {
      canvas.width = crop.w
      canvas.height = crop.h
      ctx?.drawImage(img, crop.x, crop.y, crop.w, crop.h, 0, 0, crop.w, crop.h)
      const link = document.createElement('a')
      link.download = 'cropped-image.png'
      link.href = canvas.toDataURL()
      link.click()
    }
    img.src = image
  }

  return (
    <Card className="max-w-4xl mx-auto shadow-lg">
      <CardHeader>
        <div className="flex items-center gap-3 mb-2">
          <Crop className="w-5 h-5 text-primary" />
          <CardTitle>Visual Cropper</CardTitle>
        </div>
        <CardDescription>Select and extract specific areas from your images precisely.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {!image ? (
          <div className="flex flex-col items-center justify-center border-2 border-dashed rounded-3xl p-16 bg-muted/10">
            <input type="file" onChange={handleFileChange} className="mb-4" accept="image/*" />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="space-y-4">
                <Label>Crop Position X: {crop.x}px</Label>
                <Slider value={[crop.x]} onValueChange={([v]) => setCrop({ ...crop, x: v })} max={imgDim.w - crop.w} />
                
                <Label>Crop Position Y: {crop.y}px</Label>
                <Slider value={[crop.y]} onValueChange={([v]) => setCrop({ ...crop, y: v })} max={imgDim.h - crop.h} />

                <Label>Crop Width: {crop.w}px</Label>
                <Slider value={[crop.w]} onValueChange={([v]) => setCrop({ ...crop, w: v })} max={imgDim.w - crop.x} />

                <Label>Crop Height: {crop.h}px</Label>
                <Slider value={[crop.h]} onValueChange={([v]) => setCrop({ ...crop, h: v })} max={imgDim.h - crop.y} />
              </div>
              <Button onClick={downloadCrop} className="w-full">Download Selection</Button>
            </div>
            <div className="relative p-2 bg-muted rounded-xl border flex justify-center">
              <div className="relative inline-block">
                <img src={image} alt="Main" className="max-h-[400px]" />
                <div 
                  className="absolute border-2 border-primary bg-primary/20 pointer-events-none"
                  style={{ 
                    left: `${(crop.x / imgDim.w) * 100}%`, 
                    top: `${(crop.y / imgDim.h) * 100}%`,
                    width: `${(crop.w / imgDim.w) * 100}%`,
                    height: `${(crop.h / imgDim.h) * 100}%`
                  }}
                />
              </div>
            </div>
          </div>
        )}
        <canvas ref={canvasRef} className="hidden" />
      </CardContent>
    </Card>
  )
}
