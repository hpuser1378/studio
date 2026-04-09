"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { RefreshCw } from "lucide-react"

type UnitType = 'length' | 'weight' | 'temp'

const UNITS: Record<UnitType, { label: string, units: string[] }> = {
  length: { label: 'Length', units: ['Meters', 'Kilometers', 'Miles', 'Feet', 'Inches'] },
  weight: { label: 'Weight', units: ['Kilograms', 'Grams', 'Pounds', 'Ounces'] },
  temp: { label: 'Temperature', units: ['Celsius', 'Fahrenheit', 'Kelvin'] },
}

const FACTORS: Record<string, number> = {
  // Length (Base: Meters)
  Meters: 1,
  Kilometers: 1000,
  Miles: 1609.34,
  Feet: 0.3048,
  Inches: 0.0254,
  // Weight (Base: Kilograms)
  Kilograms: 1,
  Grams: 0.001,
  Pounds: 0.453592,
  Ounces: 0.0283495,
}

export function UnitConverter() {
  const [type, setType] = useState<UnitType>('length')
  const [value, setValue] = useState("1")
  const [from, setFrom] = useState(UNITS.length.units[0])
  const [to, setTo] = useState(UNITS.length.units[1])

  const convert = () => {
    const val = parseFloat(value)
    if (isNaN(val)) return "0"

    if (type === 'temp') {
      if (from === to) return val.toString()
      let celsius = val
      if (from === 'Fahrenheit') celsius = (val - 32) * 5/9
      if (from === 'Kelvin') celsius = val - 273.15
      
      let result = celsius
      if (to === 'Fahrenheit') result = (celsius * 9/5) + 32
      if (to === 'Kelvin') result = celsius + 273.15
      return result.toFixed(2)
    }

    const fromFactor = FACTORS[from]
    const toFactor = FACTORS[to]
    return ((val * fromFactor) / toFactor).toFixed(4)
  }

  return (
    <Card className="max-w-2xl mx-auto shadow-lg border-primary/10">
      <CardHeader>
        <div className="flex items-center gap-3 mb-2">
          <RefreshCw className="w-5 h-5 text-primary" />
          <CardTitle>Unit Pro</CardTitle>
        </div>
        <CardDescription>Fast and accurate conversion across multiple systems.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label>Category</Label>
          <Select 
            value={type} 
            onValueChange={(v: UnitType) => {
              setType(v)
              setFrom(UNITS[v].units[0])
              setTo(UNITS[v].units[1])
            }}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="length">Length</SelectItem>
              <SelectItem value="weight">Weight</SelectItem>
              <SelectItem value="temp">Temperature</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>From</Label>
              <Select value={from} onValueChange={setFrom}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {UNITS[type].units.map(u => <SelectItem key={u} value={u}>{u}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <Input type="number" value={value} onChange={(e) => setValue(e.target.value)} placeholder="Enter value" />
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label>To</Label>
              <Select value={to} onValueChange={setTo}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {UNITS[type].units.map(u => <SelectItem key={u} value={u}>{u}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div className="h-10 flex items-center px-3 border rounded-md bg-muted font-bold text-primary truncate">
              {convert()} {to}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
