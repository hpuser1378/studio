"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { CalendarDays, Info } from "lucide-react"

export function AgeCalculator() {
  const [dob, setDob] = useState("")
  
  const calculateAge = () => {
    if (!dob) return null
    const birthDate = new Date(dob)
    const today = new Date()
    
    let years = today.getFullYear() - birthDate.getFullYear()
    let months = today.getMonth() - birthDate.getMonth()
    let days = today.getDate() - birthDate.getDate()

    if (months < 0 || (months === 0 && days < 0)) {
      years--
      months += 12
    }
    if (days < 0) {
      const lastMonth = new Date(today.getFullYear(), today.getMonth(), 0)
      days += lastMonth.getDate()
      months--
    }

    return { years, months, days }
  }

  const age = calculateAge()

  return (
    <Card className="max-w-xl mx-auto shadow-lg border-primary/10">
      <CardHeader>
        <div className="flex items-center gap-3 mb-2">
          <CalendarDays className="w-5 h-5 text-primary" />
          <CardTitle>Chronos Age</CardTitle>
        </div>
        <CardDescription>Calculate your exact age in years, months, and days.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-8">
        <div className="space-y-2">
          <Label htmlFor="dob">Date of Birth</Label>
          <Input 
            id="dob" 
            type="date" 
            value={dob} 
            onChange={(e) => setDob(e.target.value)} 
            className="h-12 text-lg"
          />
        </div>

        {age ? (
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-primary/5 p-6 rounded-2xl border text-center">
              <div className="text-4xl font-bold text-primary">{age.years}</div>
              <div className="text-xs uppercase font-bold text-muted-foreground mt-1">Years</div>
            </div>
            <div className="bg-primary/5 p-6 rounded-2xl border text-center">
              <div className="text-4xl font-bold text-primary">{age.months}</div>
              <div className="text-xs uppercase font-bold text-muted-foreground mt-1">Months</div>
            </div>
            <div className="bg-primary/5 p-6 rounded-2xl border text-center">
              <div className="text-4xl font-bold text-primary">{age.days}</div>
              <div className="text-xs uppercase font-bold text-muted-foreground mt-1">Days</div>
            </div>
          </div>
        ) : (
          <div className="py-12 flex flex-col items-center justify-center text-center text-muted-foreground opacity-50 space-y-2">
            <Info className="w-8 h-8" />
            <p>Select your birth date to see results</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
