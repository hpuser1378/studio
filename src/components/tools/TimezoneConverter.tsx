"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Globe } from "lucide-react"

export function TimezoneConverter() {
  const [date, setDate] = useState(new Date().toISOString().slice(0, 16))
  const zones = ["UTC", "America/New_York", "Europe/London", "Asia/Tokyo", "Australia/Sydney"];

  const format = (tz: string) => {
    try {
      return new Intl.DateTimeFormat('en-US', {
        dateStyle: 'medium',
        timeStyle: 'medium',
        timeZone: tz
      }).format(new Date(date));
    } catch (e) {
      return "Invalid date/zone";
    }
  }

  return (
    <Card className="max-w-4xl mx-auto shadow-lg">
      <CardHeader>
        <div className="flex items-center gap-3 mb-2">
          <Globe className="w-5 h-5 text-primary" />
          <CardTitle>Zone Sync</CardTitle>
        </div>
        <CardDescription>Convert local dates and times across major global timezones.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label>Reference Date & Time</Label>
          <Input type="datetime-local" value={date} onChange={(e) => setDate(e.target.value)} />
        </div>

        <div className="grid gap-3">
          {zones.map(tz => (
            <div key={tz} className="p-4 bg-muted/20 rounded-xl border flex justify-between items-center group">
              <span className="font-bold text-muted-foreground uppercase text-xs tracking-widest">{tz.split('/').pop()}</span>
              <span className="font-mono font-bold text-primary">{format(tz)}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
