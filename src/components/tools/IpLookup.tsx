"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Network, Globe, MapPin, ShieldCheck } from "lucide-react"

export function IpLookup() {
  const [info, setInfo] = useState<any>(null)

  useEffect(() => {
    // Mock local identification for demonstration
    setInfo({
      ip: "192.168.1.1 (Local Mock)",
      location: "San Francisco, USA",
      isp: "Digital Ocean",
      browser: "Next.js Browser",
      os: "WebOS"
    });
  }, [])

  return (
    <Card className="max-w-3xl mx-auto shadow-lg">
      <CardHeader>
        <div className="flex items-center gap-3 mb-2">
          <Network className="w-5 h-5 text-primary" />
          <CardTitle>Network Info</CardTitle>
        </div>
        <CardDescription>View your basic connection and network identifying information.</CardDescription>
      </CardHeader>
      <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {info && (
          <>
            <div className="p-6 bg-primary/5 rounded-2xl border flex items-center gap-4">
              <Globe className="w-10 h-10 text-primary opacity-50" />
              <div>
                <div className="text-[10px] font-bold uppercase text-muted-foreground">IP Address</div>
                <div className="text-xl font-black">{info.ip}</div>
              </div>
            </div>
            <div className="p-6 bg-accent/5 rounded-2xl border flex items-center gap-4">
              <MapPin className="w-10 h-10 text-accent opacity-50" />
              <div>
                <div className="text-[10px] font-bold uppercase text-muted-foreground">Approx. Location</div>
                <div className="text-xl font-black">{info.location}</div>
              </div>
            </div>
            <div className="p-6 bg-muted/30 rounded-2xl border flex items-center gap-4">
              <ShieldCheck className="w-10 h-10 text-muted-foreground opacity-50" />
              <div>
                <div className="text-[10px] font-bold uppercase text-muted-foreground">ISP Provider</div>
                <div className="text-xl font-black">{info.isp}</div>
              </div>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  )
}
