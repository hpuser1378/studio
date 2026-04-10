"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Shield, Info } from "lucide-react"

export function JwtDecoder() {
  const [token, setToken] = useState("")
  const [header, setHeader] = useState<any>(null)
  const [payload, setPayload] = useState<any>(null)
  const [error, setError] = useState("")

  const decode = () => {
    setError("")
    setHeader(null)
    setPayload(null)
    
    if (!token) return

    try {
      const parts = token.split('.');
      if (parts.length !== 3) throw new Error("Invalid JWT format (must have 3 parts)")

      const decodedHeader = JSON.parse(atob(parts[0].replace(/-/g, '+').replace(/_/g, '/')));
      const decodedPayload = JSON.parse(atob(parts[1].replace(/-/g, '+').replace(/_/g, '/')));

      setHeader(decodedHeader);
      setPayload(decodedPayload);
    } catch (e: any) {
      setError(e.message || "Failed to decode JWT. Ensure it is a valid base64 encoded token.");
    }
  }

  return (
    <Card className="max-w-5xl mx-auto shadow-lg">
      <CardHeader>
        <div className="flex items-center gap-3 mb-2">
          <Shield className="w-5 h-5 text-primary" />
          <CardTitle>JWT Decoder</CardTitle>
        </div>
        <CardDescription>Inspect JSON Web Tokens locally without sending data to any server.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Textarea 
            placeholder="Paste your JWT here..." 
            className="min-h-[100px] font-mono text-xs"
            value={token}
            onChange={(e) => setToken(e.target.value)}
          />
          <Button onClick={decode} className="w-full">Decode Token</Button>
        </div>

        {error && <div className="p-4 bg-destructive/10 text-destructive text-sm rounded-lg border border-destructive/20">{error}</div>}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase text-muted-foreground px-1">Header</h4>
            <div className="p-4 bg-muted rounded-xl min-h-[150px] font-mono text-sm border overflow-auto">
              {header ? JSON.stringify(header, null, 2) : <span className="opacity-30 italic">No header data</span>}
            </div>
          </div>
          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase text-muted-foreground px-1">Payload</h4>
            <div className="p-4 bg-muted rounded-xl min-h-[150px] font-mono text-sm border overflow-auto">
              {payload ? JSON.stringify(payload, null, 2) : <span className="opacity-30 italic">No payload data</span>}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
