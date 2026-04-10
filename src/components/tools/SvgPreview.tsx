"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Dot, ImageIcon } from "lucide-react"

export function SvgPreview() {
  const [svg, setSvg] = useState('<svg width="100" height="100" viewBox="0 0 100 100">\n  <circle cx="50" cy="50" r="40" stroke="blue" stroke-width="4" fill="lightblue" />\n</svg>')

  return (
    <Card className="max-w-6xl mx-auto shadow-lg h-full">
      <CardHeader>
        <div className="flex items-center gap-3 mb-2">
          <Dot className="w-5 h-5 text-primary" />
          <CardTitle>SVG Viewer</CardTitle>
        </div>
        <CardDescription>Real-time rendering and optimization preview for SVG vectors.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 h-[500px]">
          <div className="flex flex-col space-y-2">
            <h4 className="text-xs font-bold uppercase text-muted-foreground px-1">SVG Code</h4>
            <Textarea 
              className="flex-1 font-mono text-sm p-4 resize-none"
              value={svg}
              onChange={(e) => setSvg(e.target.value)}
            />
          </div>
          <div className="flex flex-col space-y-2">
            <h4 className="text-xs font-bold uppercase text-muted-foreground px-1">Live Preview</h4>
            <div className="flex-1 bg-white border rounded-xl flex items-center justify-center p-8 overflow-auto">
              <div dangerouslySetInnerHTML={{ __html: svg }} />
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
