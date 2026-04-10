"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Image as ImageIcon, Sparkles } from "lucide-react"

export function ImageFilters() {
  const [image, setImage] = useState<string | null>(null)
  const [filter, setFilter] = useState("none")

  const filters = [
    { name: 'None', val: 'none' },
    { name: 'Grayscale', val: 'grayscale(100%)' },
    { name: 'Sepia', val: 'sepia(100%)' },
    { name: 'Invert', val: 'invert(100%)' },
    { name: 'Blur', val: 'blur(4px)' },
    { name: 'Brightness', val: 'brightness(150%)' },
    { name: 'Contrast', val: 'contrast(200%)' },
    { name: 'Saturate', val: 'saturate(300%)' },
  ]

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (ev) => setImage(ev.target?.result as string)
      reader.readAsDataURL(file)
    }
  }

  return (
    <Card className="max-w-4xl mx-auto shadow-lg">
      <CardHeader>
        <div className="flex items-center gap-3 mb-2">
          <ImageIcon className="w-5 h-5 text-primary" />
          <CardTitle>Filter Studio</CardTitle>
        </div>
        <CardDescription>Apply professional post-processing effects to your images visually.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {!image ? (
          <div className="flex flex-col items-center justify-center border-2 border-dashed rounded-3xl p-16 bg-muted/10">
            <input type="file" onChange={handleFileChange} accept="image/*" />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="md:col-span-3 p-4 bg-muted/30 rounded-3xl border flex items-center justify-center overflow-hidden">
              <img src={image} alt="Target" className="max-h-[500px] rounded-xl shadow-2xl transition-all duration-500" style={{ filter }} />
            </div>
            <div className="space-y-2">
              <Label className="text-[10px] font-bold uppercase text-muted-foreground tracking-widest px-1">Presets</Label>
              {filters.map(f => (
                <Button 
                  key={f.val} 
                  variant={filter === f.val ? "default" : "outline"} 
                  className="w-full justify-start h-10"
                  onClick={() => setFilter(f.val)}
                >
                  <Sparkles className="w-3 h-3 mr-2" />
                  {f.name}
                </Button>
              ))}
              <Button variant="ghost" className="w-full text-destructive" onClick={() => setImage(null)}>Clear Image</Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

function Label({ children, className }: { children: React.ReactNode, className?: string }) {
  return <div className={className}>{children}</div>
}
