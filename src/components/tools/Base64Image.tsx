"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Database, ImagePlus, Copy, Check } from "lucide-react"

export function Base64Image() {
  const [base64, setBase64] = useState("")
  const [copied, setCopied] = useState(false)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setBase64(reader.result as string);
      reader.readAsDataURL(file);
    }
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(base64);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <Card className="max-w-4xl mx-auto shadow-lg">
      <CardHeader>
        <div className="flex items-center gap-3 mb-2">
          <Database className="w-5 h-5 text-primary" />
          <CardTitle>Image to Base64</CardTitle>
        </div>
        <CardDescription>Convert visual assets into base64 encoded strings for CSS or HTML inclusion.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex flex-col items-center justify-center border-2 border-dashed rounded-3xl p-12 bg-muted/10">
          <ImagePlus className="w-12 h-12 text-muted-foreground mb-4 opacity-20" />
          <input type="file" onChange={handleFileChange} className="mb-4" accept="image/*" />
          <p className="text-sm text-muted-foreground">Select an image to see results</p>
        </div>

        {base64 && (
          <div className="space-y-4">
            <div className="flex justify-between items-center px-1">
              <span className="text-xs font-bold uppercase text-muted-foreground">Base64 Data URI</span>
              <Button size="sm" variant="ghost" onClick={handleCopy}>
                {copied ? <Check className="w-4 h-4 text-green-500 mr-2" /> : <Copy className="w-4 h-4 mr-2" />}
                Copy String
              </Button>
            </div>
            <Textarea readOnly value={base64} className="min-h-[150px] font-mono text-xs" />
            <div className="p-4 bg-muted/50 rounded-xl border flex flex-col items-center">
              <span className="text-xs font-bold text-muted-foreground mb-2">Visual Preview</span>
              <img src={base64} alt="Preview" className="max-h-48 border shadow-sm rounded-lg" />
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
