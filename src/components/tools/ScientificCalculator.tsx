"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Sigma } from "lucide-react"

export function ScientificCalculator() {
  const [display, setDisplay] = useState("0")
  const [equation, setEquation] = useState("")

  const handleNumber = (n: string) => {
    setDisplay(prev => (prev === "0" ? n : prev + n))
  }

  const handleOp = (op: string) => {
    setEquation(display + " " + op + " ")
    setDisplay("0")
  }

  const calculate = () => {
    try {
      const result = eval(equation + display)
      setDisplay(String(result))
      setEquation("")
    } catch {
      setDisplay("Error")
    }
  }

  const handleFunc = (func: string) => {
    const val = parseFloat(display)
    let res = 0
    switch (func) {
      case 'sin': res = Math.sin(val); break;
      case 'cos': res = Math.cos(val); break;
      case 'tan': res = Math.tan(val); break;
      case 'log': res = Math.log10(val); break;
      case 'sqrt': res = Math.sqrt(val); break;
      case 'pow': setEquation(display + " ** "); setDisplay("0"); return;
    }
    setDisplay(String(res))
  }

  return (
    <Card className="max-w-md mx-auto bg-zinc-950 border-zinc-800 shadow-2xl rounded-3xl overflow-hidden">
      <CardContent className="p-6 space-y-4">
        <div className="bg-zinc-900/50 p-6 rounded-2xl text-right min-h-[120px] flex flex-col justify-end border border-zinc-800">
          <div className="text-zinc-500 text-sm h-6 font-mono">{equation}</div>
          <div className="text-white text-5xl font-bold tracking-tighter overflow-hidden font-mono">{display}</div>
        </div>

        <div className="grid grid-cols-4 gap-2">
          {['sin', 'cos', 'tan', 'log'].map(f => (
            <Button key={f} variant="outline" className="bg-zinc-800 border-zinc-700 text-zinc-300 hover:bg-zinc-700 h-12" onClick={() => handleFunc(f)}>{f}</Button>
          ))}
          {['sqrt', '(', ')', '^'].map(f => (
            <Button key={f} variant="outline" className="bg-zinc-800 border-zinc-700 text-zinc-300 hover:bg-zinc-700 h-12" onClick={() => f === '^' ? handleFunc('pow') : handleNumber(f)}>{f}</Button>
          ))}
          
          {[7, 8, 9, '/'].map(v => (
            <Button key={v} className="h-14 bg-zinc-900 text-white hover:bg-zinc-800 text-lg" onClick={() => typeof v === 'number' ? handleNumber(String(v)) : handleOp(v)}>{v === '/' ? '÷' : v}</Button>
          ))}
          {[4, 5, 6, '*'].map(v => (
            <Button key={v} className="h-14 bg-zinc-900 text-white hover:bg-zinc-800 text-lg" onClick={() => typeof v === 'number' ? handleNumber(String(v)) : handleOp(v)}>{v === '*' ? '×' : v}</Button>
          ))}
          {[1, 2, 3, '-'].map(v => (
            <Button key={v} className="h-14 bg-zinc-900 text-white hover:bg-zinc-800 text-lg" onClick={() => typeof v === 'number' ? handleNumber(String(v)) : handleOp(v)}>{v}</Button>
          ))}
          <Button className="h-14 bg-zinc-900 text-white hover:bg-zinc-800 text-lg" onClick={() => setDisplay("0")}>C</Button>
          <Button className="h-14 bg-zinc-900 text-white hover:bg-zinc-800 text-lg" onClick={() => handleNumber("0")}>0</Button>
          <Button className="h-14 bg-accent text-white hover:bg-accent/90 text-xl font-bold" onClick={calculate}>=</Button>
          <Button className="h-14 bg-primary text-white hover:bg-primary/90 text-lg" onClick={() => handleOp("+")}>+</Button>
        </div>
      </CardContent>
    </Card>
  )
}
