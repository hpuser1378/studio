"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Info, Copy, Check } from "lucide-react"

const CHARS = ["⌘", "⌥", "⇧", "⌃", "←", "↑", "→", "↓", "✓", "✗", "★", "☆", "♥", "♦", "♣", "♠", "π", "∞", "±", "×", "÷", "≈", "≠", "≤", "≥", "∑", "∫", "Δ", "Ω", "μ"];

export function CharacterMap() {
  const [copied, setCopied] = useState<string | null>(null)

  const handleCopy = (c: string) => {
    navigator.clipboard.writeText(c);
    setCopied(c);
    setTimeout(() => setCopied(null), 2000);
  }

  return (
    <Card className="max-w-4xl mx-auto shadow-lg">
      <CardHeader>
        <div className="flex items-center gap-3 mb-2">
          <Info className="w-5 h-5 text-primary" />
          <CardTitle>Special Symbols Library</CardTitle>
        </div>
        <CardDescription>Quick access to common symbols and special characters for designers and editors.</CardDescription>
      </CardHeader>
      <CardContent className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-10 gap-3">
        {CHARS.map(c => (
          <Button 
            key={c} 
            variant="outline" 
            onClick={() => handleCopy(c)}
            className="h-16 text-2xl hover:bg-primary hover:text-white transition-all"
          >
            {copied === c ? <Check className="w-4 h-4 text-green-500" /> : c}
          </Button>
        ))}
      </CardContent>
    </Card>
  )
}
