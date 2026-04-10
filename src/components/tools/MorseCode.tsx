"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Dot, ArrowDownUp } from "lucide-react"

const MORSE_MAP: Record<string, string> = {
  'A': '.-', 'B': '-...', 'C': '-.-.', 'D': '-..', 'E': '.', 'F': '..-.',
  'G': '--.', 'H': '....', 'I': '..', 'J': '.---', 'K': '-.-', 'L': '.-..',
  'M': '--', 'N': '-.', 'O': '---', 'P': '.--.', 'Q': '--.-', 'R': '.-.',
  'S': '...', 'T': '-', 'U': '..-', 'V': '...-', 'W': '.--', 'X': '-..-',
  'Y': '-.--', 'Z': '--..', '1': '.----', '2': '..---', '3': '...--',
  '4': '....-', '5': '.....', '6': '-....', '7': '--...', '8': '---..',
  '9': '----.', '0': '-----', ' ': '/'
};

export function MorseCode() {
  const [input, setInput] = useState("")
  const [output, setOutput] = useState("")

  const encode = () => {
    const res = input.toUpperCase().split('').map(c => MORSE_MAP[c] || '').join(' ');
    setOutput(res);
  }

  const decode = () => {
    const REVERSE_MAP = Object.fromEntries(Object.entries(MORSE_MAP).map(([k, v]) => [v, k]));
    const res = input.split(' ').map(s => REVERSE_MAP[s] || '').join('');
    setOutput(res);
  }

  return (
    <Card className="max-w-4xl mx-auto shadow-lg">
      <CardHeader>
        <div className="flex items-center gap-3 mb-2">
          <Dot className="w-5 h-5 text-primary" />
          <CardTitle>Morse Link</CardTitle>
        </div>
        <CardDescription>Encode plain text into Morse code or translate code back to readable text.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <Textarea 
          placeholder="Enter text or morse (e.g. ... --- ...)..." 
          className="min-h-[150px] font-mono tracking-widest"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <div className="flex gap-2">
          <Button onClick={encode} className="flex-1">Text to Morse</Button>
          <Button onClick={decode} variant="secondary" className="flex-1">Morse to Text</Button>
          <Button variant="outline" onClick={() => setInput(output)}><ArrowDownUp className="w-4 h-4" /></Button>
        </div>
        <div className="p-4 bg-muted rounded-xl min-h-[150px] font-mono text-sm break-all border overflow-y-auto">
          {output || <span className="opacity-50">Output will appear here...</span>}
        </div>
      </CardContent>
    </Card>
  )
}
