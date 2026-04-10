"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Calendar, RefreshCw } from "lucide-react"

export function UnixTimestamp() {
  const [currentEpoch, setCurrentEpoch] = useState(0)
  const [inputEpoch, setInputEpoch] = useState("")
  const [humanDate, setHumanDate] = useState("")

  useEffect(() => {
    const timer = setInterval(() => setCurrentEpoch(Math.floor(Date.now() / 1000)), 1000)
    return () => clearInterval(timer)
  }, [])

  const convert = () => {
    const val = parseInt(inputEpoch)
    if (isNaN(val)) return setHumanDate("Invalid timestamp")
    const date = new Date(val * 1000)
    setHumanDate(date.toUTCString())
  }

  return (
    <Card className="max-w-2xl mx-auto shadow-lg">
      <CardHeader>
        <div className="flex items-center gap-3 mb-2">
          <Calendar className="w-5 h-5 text-primary" />
          <CardTitle>Unix Timestamp Converter</CardTitle>
        </div>
        <CardDescription>Convert between epoch seconds and human-readable UTC dates.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-8">
        <div className="p-6 bg-primary/5 rounded-2xl border text-center">
          <div className="text-xs font-bold uppercase text-muted-foreground mb-1 tracking-widest">Current Unix Epoch</div>
          <div className="text-4xl font-black text-primary font-mono">{currentEpoch}</div>
        </div>

        <div className="space-y-4">
          <div className="space-y-2">
            <Label>Unix Epoch Seconds</Label>
            <div className="flex gap-2">
              <Input 
                type="number" 
                value={inputEpoch} 
                onChange={(e) => setInputEpoch(e.target.value)} 
                placeholder="e.g. 1709212800"
              />
              <Button onClick={convert}>Convert</Button>
            </div>
          </div>

          <div className="p-4 bg-muted rounded-xl min-h-[60px] flex items-center justify-center font-bold text-center border">
            {humanDate || <span className="text-muted-foreground italic font-normal">Conversion results will appear here</span>}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
