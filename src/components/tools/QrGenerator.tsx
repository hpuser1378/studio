"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { QrCode, Download, Share2 } from "lucide-react"

export function QrGenerator() {
  const [text, setText] = useState("https://smarttools.pro")
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(text)}`

  return (
    <Card className="max-w-xl mx-auto shadow-lg">
      <CardHeader>
        <div className="flex items-center gap-3 mb-2">
          <QrCode className="w-5 h-5 text-primary" />
          <CardTitle>QR Master</CardTitle>
        </div>
        <CardDescription>Generate high-quality QR codes for links, text, or vCards.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6 flex flex-col items-center">
        <div className="w-full space-y-2">
          <Label>Content</Label>
          <Input 
            value={text} 
            onChange={(e) => setText(e.target.value)} 
            placeholder="Enter URL or text..."
          />
        </div>
        
        <div className="p-8 bg-white rounded-3xl border shadow-inner flex items-center justify-center">
          <img src={qrUrl} alt="QR Code" className="w-64 h-64" />
        </div>

        <div className="flex gap-2 w-full">
          <Button className="flex-1" variant="outline"><Download className="w-4 h-4 mr-2" /> Download SVG</Button>
          <Button className="flex-1"><Share2 className="w-4 h-4 mr-2" /> Share QR</Button>
        </div>
      </CardContent>
    </Card>
  )
}
