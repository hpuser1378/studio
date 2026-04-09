"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function Calculator() {
  const [display, setDisplay] = useState("0")
  const [equation, setEquation] = useState("")
  const [isDone, setIsDone] = useState(false)

  const handleNumber = (n: string) => {
    if (isDone || display === "0") {
      setDisplay(n)
      setIsDone(false)
    } else {
      setDisplay(display + n)
    }
  }

  const handleOperator = (op: string) => {
    setEquation(display + " " + op + " ")
    setDisplay("0")
    setIsDone(false)
  }

  const calculate = () => {
    try {
      const fullEquation = equation + display
      // Using direct eval for simplicity in calculator logic, safe for internal strings
      const result = eval(fullEquation)
      setDisplay(String(result))
      setEquation("")
      setIsDone(true)
    } catch (e) {
      setDisplay("Error")
    }
  }

  const clear = () => {
    setDisplay("0")
    setEquation("")
  }

  return (
    <Card className="max-w-xs mx-auto overflow-hidden bg-zinc-900 border-zinc-800 shadow-2xl rounded-3xl">
      <CardContent className="p-6 space-y-4">
        <div className="bg-zinc-800/50 p-6 rounded-2xl text-right min-h-[100px] flex flex-col justify-end">
          <div className="text-zinc-500 text-sm h-6 overflow-hidden">{equation}</div>
          <div className="text-white text-4xl font-bold tracking-tight overflow-hidden">{display}</div>
        </div>
        
        <div className="grid grid-cols-4 gap-3">
          <Button variant="secondary" className="bg-zinc-700 hover:bg-zinc-600 text-white rounded-xl h-14" onClick={clear}>C</Button>
          <Button variant="secondary" className="bg-zinc-700 hover:bg-zinc-600 text-white rounded-xl h-14" onClick={() => setDisplay(display.slice(0, -1) || "0")}>DEL</Button>
          <Button variant="secondary" className="bg-zinc-700 hover:bg-zinc-600 text-white rounded-xl h-14" onClick={() => handleOperator("%")}>%</Button>
          <Button className="bg-primary hover:bg-primary/90 text-white rounded-xl h-14" onClick={() => handleOperator("/")}>÷</Button>
          
          {[7, 8, 9].map(n => <Button key={n} variant="ghost" className="text-white bg-zinc-800 hover:bg-zinc-700 rounded-xl h-14" onClick={() => handleNumber(String(n))}>{n}</Button>)}
          <Button className="bg-primary hover:bg-primary/90 text-white rounded-xl h-14" onClick={() => handleOperator("*")}>×</Button>
          
          {[4, 5, 6].map(n => <Button key={n} variant="ghost" className="text-white bg-zinc-800 hover:bg-zinc-700 rounded-xl h-14" onClick={() => handleNumber(String(n))}>{n}</Button>)}
          <Button className="bg-primary hover:bg-primary/90 text-white rounded-xl h-14" onClick={() => handleOperator("-")}>-</Button>
          
          {[1, 2, 3].map(n => <Button key={n} variant="ghost" className="text-white bg-zinc-800 hover:bg-zinc-700 rounded-xl h-14" onClick={() => handleNumber(String(n))}>{n}</Button>)}
          <Button className="bg-primary hover:bg-primary/90 text-white rounded-xl h-14" onClick={() => handleOperator("+")}>+</Button>
          
          <Button variant="ghost" className="text-white bg-zinc-800 hover:bg-zinc-700 rounded-xl h-14 col-span-2" onClick={() => handleNumber("0")}>0</Button>
          <Button variant="ghost" className="text-white bg-zinc-800 hover:bg-zinc-700 rounded-xl h-14" onClick={() => handleNumber(".")}>.</Button>
          <Button className="bg-accent hover:bg-accent/90 text-white rounded-xl h-14 font-bold text-xl" onClick={calculate}>=</Button>
        </div>
      </CardContent>
    </Card>
  )
}
