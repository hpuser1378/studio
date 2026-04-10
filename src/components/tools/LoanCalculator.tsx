"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Coins } from "lucide-react"

export function LoanCalculator() {
  const [amount, setAmount] = useState(10000)
  const [rate, setRate] = useState(5.5)
  const [years, setYears] = useState(5)

  const calculateMonthly = () => {
    const r = rate / 100 / 12;
    const n = years * 12;
    const p = amount;
    if (r === 0) return (p / n).toFixed(2);
    const m = (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    return m.toFixed(2);
  }

  const monthly = calculateMonthly();
  const total = (parseFloat(monthly) * years * 12).toFixed(2);
  const interest = (parseFloat(total) - amount).toFixed(2);

  return (
    <Card className="max-w-3xl mx-auto shadow-lg">
      <CardHeader>
        <div className="flex items-center gap-3 mb-2">
          <Coins className="w-5 h-5 text-primary" />
          <CardTitle>Loan Pro</CardTitle>
        </div>
        <CardDescription>Plan your finances with accurate monthly installment estimates.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div className="space-y-4">
              <Label>Loan Amount: <span className="text-primary font-bold">${amount.toLocaleString()}</span></Label>
              <Slider value={[amount]} onValueChange={([v]) => setAmount(v)} min={1000} max={1000000} step={1000} />
            </div>
            <div className="space-y-4">
              <Label>Annual Interest Rate: <span className="text-primary font-bold">{rate}%</span></Label>
              <Slider value={[rate * 10]} onValueChange={([v]) => setRate(v / 10)} min={1} max={300} step={1} />
            </div>
            <div className="space-y-4">
              <Label>Loan Term: <span className="text-primary font-bold">{years} Years</span></Label>
              <Slider value={[years]} onValueChange={([v]) => setYears(v)} min={1} max={30} step={1} />
            </div>
          </div>

          <div className="bg-muted/30 p-8 rounded-3xl border flex flex-col items-center justify-center space-y-6 shadow-inner">
            <div className="text-center">
              <div className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-1">Monthly Payment</div>
              <div className="text-5xl font-black text-primary">${monthly}</div>
            </div>
            <div className="grid grid-cols-2 w-full gap-4 pt-4 border-t border-border">
              <div className="text-center border-r">
                <div className="text-[10px] uppercase font-bold text-muted-foreground">Total Interest</div>
                <div className="text-sm font-bold text-accent">${interest}</div>
              </div>
              <div className="text-center">
                <div className="text-[10px] uppercase font-bold text-muted-foreground">Total Paid</div>
                <div className="text-sm font-bold text-foreground">${total}</div>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
