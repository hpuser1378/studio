"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Network, Search } from "lucide-react"

export function UrlParser() {
  const [url, setUrl] = useState("https://smarttools.pro/tools/url-parser?id=123#section")
  const [parsed, setParsed] = useState<any>(null)

  const parse = () => {
    try {
      const obj = new URL(url);
      setParsed({
        protocol: obj.protocol,
        host: obj.host,
        hostname: obj.hostname,
        pathname: obj.pathname,
        search: obj.search,
        hash: obj.hash,
        params: Object.fromEntries(obj.searchParams)
      });
    } catch (e) {
      setParsed(null);
    }
  }

  return (
    <Card className="max-w-4xl mx-auto shadow-lg">
      <CardHeader>
        <div className="flex items-center gap-3 mb-2">
          <Network className="w-5 h-5 text-primary" />
          <CardTitle>URL Parser</CardTitle>
        </div>
        <CardDescription>Deconstruct complex URLs into components for inspection and debugging.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex gap-2">
          <Input value={url} onChange={(e) => setUrl(e.target.value)} placeholder="Enter URL..." />
          <Button onClick={parse}><Search className="w-4 h-4 mr-2" /> Parse</Button>
        </div>

        {parsed && (
          <div className="grid gap-3 pt-4 border-t">
            {Object.entries(parsed).map(([k, v]) => (
              <div key={k} className="p-3 bg-muted/20 rounded-lg border flex justify-between items-center text-sm">
                <span className="font-bold text-muted-foreground uppercase text-[10px] tracking-widest">{k}</span>
                <span className="font-mono break-all text-right">{typeof v === 'object' ? JSON.stringify(v) : String(v)}</span>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
