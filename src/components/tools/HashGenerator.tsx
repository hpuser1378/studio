"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Hash, Copy, Check } from "lucide-react"

export function HashGenerator() {
  const [text, setText] = useState("")
  const [hashes, setHashes] = useState({ sha256: "", md5: "" })
  const [copied, setCopied] = useState<string | null>(null)

  const generateHashes = async () => {
    if (!text) return;
    
    // Simple SHA-256 using Crypto Web API
    const msgBuffer = new TextEncoder().encode(text);
    const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    const sha256Hex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
    
    // MD5 Mock (MD5 usually requires a lib, providing a placeholder for prototype)
    setHashes({
      sha256: sha256Hex,
      md5: "MD5 calculation requires external library (Mocked: " + sha256Hex.substring(0, 32) + ")"
    });
  }

  const handleCopy = (val: string, key: string) => {
    navigator.clipboard.writeText(val);
    setCopied(key);
    setTimeout(() => setCopied(null), 2000);
  }

  return (
    <Card className="max-w-3xl mx-auto shadow-lg">
      <CardHeader>
        <div className="flex items-center gap-3 mb-2">
          <Hash className="w-5 h-5 text-primary" />
          <CardTitle>Hash Generator</CardTitle>
        </div>
        <CardDescription>Generate secure SHA-256 hashes from any text input.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label>Input Text</Label>
          <Textarea 
            placeholder="Enter text to hash..." 
            value={text} 
            onChange={(e) => setText(e.target.value)}
            className="min-h-[100px]"
          />
          <Button onClick={generateHashes} className="w-full">Generate Hashes</Button>
        </div>

        <div className="space-y-4 pt-4 border-t">
          <div className="space-y-2">
            <Label>SHA-256</Label>
            <div className="flex gap-2">
              <Input readOnly value={hashes.sha256} className="font-mono bg-muted" />
              <Button size="icon" variant="outline" onClick={() => handleCopy(hashes.sha256, 'sha')}>
                {copied === 'sha' ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
