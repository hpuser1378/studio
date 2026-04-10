"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { DollarSign, ArrowRightLeft } from "lucide-react"

const RATES: Record<string, number> = {
  USD: 1,
  EUR: 0.92,
  GBP: 0.79,
  JPY: 150.15,
  CAD: 1.35,
  AUD: 1.53,
}

export function CurrencyConverter() {
  const [amount, setAmount] = useState("100")
  const [from, setFrom] = useState("USD")
  const [to, setTo] = useState("EUR")

  const convert = () => {
    const val = parseFloat(amount)
    if (isNaN(val)) return "0.00"
    const usd = val / RATES[from]
    return (usd * RATES[to]).toFixed(2)
  }

  return (
    <Card className="max-w-xl mx-auto shadow-lg border-primary/10">
      <CardHeader className="bg-primary/5 border-b">
        <div className="flex items-center gap-3 mb-2">
          <DollarSign className="w-5 h-5 text-primary" />
          <CardTitle>Global Exchange</CardTitle>
        </div>
        <CardDescription>Instant currency estimates based on standard market rates.</CardDescription>
      </CardHeader>
      <CardContent className="p-6 space-y-8">
        <div className="space-y-2">
          <Label>Amount</Label>
          <Input 
            type="number" 
            value={amount} 
            onChange={(e) => setAmount(e.target.value)} 
            className="h-12 text-xl font-bold"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[1fr,auto,1fr] items-center gap-4">
          <div className="space-y-2">
            <Label>From</Label>
            <Select value={from} onValueChange={setFrom}>
              <SelectTrigger className="h-12">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {Object.keys(RATES).map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          
          <div className="flex justify-center pt-6">
            <div className="p-2 rounded-full bg-muted border">
              <ArrowRightLeft className="w-4 h-4 text-muted-foreground" />
            </div>
          </div>

          <div className="space-y-2">
            <Label>To</Label>
            <Select value={to} onValueChange={setTo}>
              <SelectTrigger className="h-12">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {Object.keys(RATES).map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="p-8 bg-primary/10 rounded-3xl border-2 border-primary/20 text-center space-y-2">
          <div className="text-xs font-bold text-primary uppercase tracking-widest">Converted Amount</div>
          <div className="text-5xl font-black text-primary">
            {convert()} <span className="text-2xl font-normal">{to}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
