"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Receipt } from "lucide-react"

export function TipCalculator() {
  const [bill, setBill] = useState(50)
  const [tipPercent, setTipPercent] = useState(15)
  const [people, setPeople] = useState(1)

  const tipTotal = bill * (tipPercent / 100);
  const total = bill + tipTotal;
  const perPerson = total / Math.max(1, people);

  return (
    <Card className="max-w-xl mx-auto shadow-lg">
      <CardHeader>
        <div className="flex items-center gap-3 mb-2">
          <Receipt className="w-5 h-5 text-primary" />
          <CardTitle>Tip Guide</CardTitle>
        </div>
        <CardDescription>Quickly calculate tips and split the bill fairly among friends.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-8">
        <div className="space-y-4">
          <div className="space-y-2">
            <Label>Bill Amount ($)</Label>
            <Input type="number" value={bill} onChange={(e) => setBill(parseFloat(e.target.value) || 0)} className="h-12 text-xl" />
          </div>
          <div className="space-y-2">
            <Label>Tip Percentage (%)</Label>
            <div className="grid grid-cols-4 gap-2">
              {[10, 15, 20, 25].map(p => (
                <Button key={p} variant={tipPercent === p ? "default" : "outline"} onClick={() => setTipPercent(p)}>{p}%</Button>
              ))}
            </div>
            <Input type="number" value={tipPercent} onChange={(e) => setTipPercent(parseFloat(e.target.value) || 0)} className="mt-2" />
          </div>
          <div className="space-y-2">
            <Label>Number of People</Label>
            <Input type="number" value={people} onChange={(e) => setPeople(parseInt(e.target.value) || 1)} min={1} />
          </div>
        </div>

        <div className="p-8 bg-accent/5 rounded-3xl border border-accent/20 space-y-4 shadow-inner">
          <div className="flex justify-between items-center">
            <span className="text-sm font-bold text-muted-foreground uppercase">Tip Amount</span>
            <span className="text-2xl font-black text-accent">${tipTotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between items-center pt-4 border-t border-accent/10">
            <div className="flex flex-col">
              <span className="text-sm font-bold text-muted-foreground uppercase">Total Per Person</span>
              <span className="text-[10px] text-muted-foreground">Includes bill + tip</span>
            </div>
            <span className="text-4xl font-black text-primary">${perPerson.toFixed(2)}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
