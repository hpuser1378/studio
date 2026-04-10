"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Contrast, CheckCircle2, XCircle } from "lucide-react"

export function ContrastChecker() {
  const [bg, setBg] = useState("#ffffff")
  const [fg, setFg] = useState("#2563eb")

  const getLuminance = (hex: string) => {
    const rgb = hex.replace(/^#/, '').match(/.{2}/g)?.map(x => parseInt(x, 16) / 255) || [0, 0, 0];
    const a = rgb.map(v => v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4));
    return 0.2126 * a[0] + 0.7152 * a[1] + 0.0722 * a[2];
  }

  const l1 = getLuminance(bg);
  const l2 = getLuminance(fg);
  const ratio = (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);

  const Status = ({ label, pass }: { label: string, pass: boolean }) => (
    <div className="flex items-center justify-between p-3 bg-card border rounded-lg">
      <span className="text-sm font-bold">{label}</span>
      {pass ? <div className="flex items-center text-green-500 gap-1 text-xs font-bold uppercase"><CheckCircle2 className="w-4 h-4" /> Pass</div> : <div className="flex items-center text-red-500 gap-1 text-xs font-bold uppercase"><XCircle className="w-4 h-4" /> Fail</div>}
    </div>
  )

  return (
    <Card className="max-w-4xl mx-auto shadow-lg">
      <CardHeader>
        <div className="flex items-center gap-3 mb-2">
          <Contrast className="w-5 h-5 text-primary" />
          <CardTitle>Contrast Pro</CardTitle>
        </div>
        <CardDescription>Check WCAG compliance for text accessibility across different backgrounds.</CardDescription>
      </CardHeader>
      <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="space-y-6">
          <div className="space-y-2">
            <Label>Background Color</Label>
            <div className="flex gap-2">
              <Input value={bg} onChange={(e) => setBg(e.target.value)} />
              <div className="w-10 h-10 rounded border" style={{ backgroundColor: bg }} />
            </div>
          </div>
          <div className="space-y-2">
            <Label>Foreground Color</Label>
            <div className="flex gap-2">
              <Input value={fg} onChange={(e) => setFg(e.target.value)} />
              <div className="w-10 h-10 rounded border" style={{ backgroundColor: fg }} />
            </div>
          </div>

          <div className="p-8 rounded-3xl border flex items-center justify-center text-center transition-colors" style={{ backgroundColor: bg, color: fg }}>
            <div className="space-y-2">
              <div className="text-3xl font-black">Sample Text</div>
              <p className="text-sm opacity-80">Quickly verify readability with this live interactive sample.</p>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="p-6 bg-muted rounded-2xl border text-center">
            <div className="text-xs font-bold uppercase text-muted-foreground tracking-widest mb-1">Contrast Ratio</div>
            <div className="text-5xl font-black text-primary">{ratio.toFixed(2)}:1</div>
          </div>

          <div className="grid gap-2">
            <Status label="Normal Text (AA)" pass={ratio >= 4.5} />
            <Status label="Large Text (AA)" pass={ratio >= 3} />
            <Status label="Normal Text (AAA)" pass={ratio >= 7} />
            <Status label="Large Text (AAA)" pass={ratio >= 4.5} />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
