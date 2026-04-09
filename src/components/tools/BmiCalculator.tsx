"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Dumbbell, Info } from "lucide-react"

export function BmiCalculator() {
  const [weight, setWeight] = useState("70")
  const [height, setHeight] = useState("175")

  const calculateBmi = () => {
    const w = parseFloat(weight)
    const h = parseFloat(height) / 100
    if (isNaN(w) || isNaN(h) || h === 0) return 0
    return (w / (h * h)).toFixed(1)
  }

  const bmi = parseFloat(calculateBmi())

  const getStatus = (val: number) => {
    if (val < 18.5) return { label: "Underweight", color: "text-blue-500" }
    if (val < 25) return { label: "Healthy Weight", color: "text-green-500" }
    if (val < 30) return { label: "Overweight", color: "text-yellow-500" }
    return { label: "Obese", color: "text-red-500" }
  }

  const status = getStatus(bmi)

  return (
    <Card className="max-w-xl mx-auto shadow-lg border-primary/10">
      <CardHeader>
        <div className="flex items-center gap-3 mb-2">
          <Dumbbell className="w-5 h-5 text-primary" />
          <CardTitle>Health BMI</CardTitle>
        </div>
        <CardDescription>Determine your Body Mass Index using metric measurements.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>Weight (kg)</Label>
            <Input type="number" value={weight} onChange={(e) => setWeight(e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label>Height (cm)</Label>
            <Input type="number" value={height} onChange={(e) => setHeight(e.target.value)} />
          </div>
        </div>

        <div className="p-8 bg-muted/30 rounded-3xl border text-center space-y-2 shadow-inner">
          <div className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Your BMI Score</div>
          <div className="text-6xl font-black text-primary">{bmi}</div>
          <div className={`text-xl font-bold ${status.color}`}>{status.label}</div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-[10px] uppercase font-bold text-center text-muted-foreground pt-4 border-t">
          <div>Under: &lt;18.5</div>
          <div>Healthy: 18.5-25</div>
          <div>Over: 25-30</div>
          <div>Obese: &gt;30</div>
        </div>
      </CardContent>
    </Card>
  )
}
