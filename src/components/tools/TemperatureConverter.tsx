"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Thermometer } from "lucide-react"

export function TemperatureConverter() {
  const [celsius, setCelsius] = useState("20")
  const [fahrenheit, setFahrenheit] = useState("68")
  const [kelvin, setKelvin] = useState("293.15")

  const handleC = (val: string) => {
    setCelsius(val)
    const v = parseFloat(val)
    if (isNaN(v)) return
    setFahrenheit(((v * 9/5) + 32).toFixed(2))
    setKelvin((v + 273.15).toFixed(2))
  }

  const handleF = (val: string) => {
    setFahrenheit(val)
    const v = parseFloat(val)
    if (isNaN(v)) return
    const c = (v - 32) * 5/9
    setCelsius(c.toFixed(2))
    setKelvin((c + 273.15).toFixed(2))
  }

  const handleK = (val: string) => {
    setKelvin(val)
    const v = parseFloat(val)
    if (isNaN(v)) return
    const c = v - 273.15
    setCelsius(c.toFixed(2))
    setFahrenheit(((c * 9/5) + 32).toFixed(2))
  }

  return (
    <Card className="max-w-xl mx-auto shadow-lg">
      <CardHeader>
        <div className="flex items-center gap-3 mb-2">
          <Thermometer className="w-5 h-5 text-primary" />
          <CardTitle>Thermal Scale</CardTitle>
        </div>
        <CardDescription>Convert between global temperature standards accurately.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-2">
            <Label>Celsius (°C)</Label>
            <Input type="number" value={celsius} onChange={(e) => handleC(e.target.value)} className="h-12" />
          </div>
          <div className="space-y-2">
            <Label>Fahrenheit (°F)</Label>
            <Input type="number" value={fahrenheit} onChange={(e) => handleF(e.target.value)} className="h-12" />
          </div>
          <div className="space-y-2">
            <Label>Kelvin (K)</Label>
            <Input type="number" value={kelvin} onChange={(e) => handleK(e.target.value)} className="h-12" />
          </div>
        </div>

        <div className="relative pt-12 pb-6">
          <div className="h-4 w-full bg-gradient-to-r from-blue-500 via-yellow-400 to-red-500 rounded-full" />
          <div className="flex justify-between text-[10px] uppercase font-bold text-muted-foreground mt-2">
            <span>Freezing</span>
            <span>Ambient</span>
            <span>Boiling</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
