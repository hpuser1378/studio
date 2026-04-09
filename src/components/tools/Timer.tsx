"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Clock, Play, Pause, RotateCcw } from "lucide-react"

export function Timer() {
  const [time, setTime] = useState(0)
  const [isRunning, setIsRunning] = useState(false)

  useEffect(() => {
    let interval: any
    if (isRunning) {
      interval = setInterval(() => {
        setTime((prevTime) => prevTime + 10)
      }, 10)
    } else {
      clearInterval(interval)
    }
    return () => clearInterval(interval)
  }, [isRunning])

  const formatTime = (t: number) => {
    const minutes = Math.floor(t / 60000)
    const seconds = Math.floor((t % 60000) / 1000)
    const milliseconds = Math.floor((t % 1000) / 10)
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}.${milliseconds.toString().padStart(2, '0')}`
  }

  return (
    <Card className="max-w-xl mx-auto shadow-lg overflow-hidden">
      <CardHeader className="text-center">
        <div className="flex justify-center mb-4">
          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
            <Clock className="w-6 h-6 text-primary" />
          </div>
        </div>
        <CardTitle className="text-3xl font-bold">Precision Stopwatch</CardTitle>
        <CardDescription>Accurate to 10 milliseconds. Perfect for professional timing tasks.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-8 flex flex-col items-center pb-12">
        <div className="text-7xl md:text-8xl font-mono font-bold tracking-tight text-primary p-12 bg-muted/30 rounded-full border-8 border-background shadow-xl">
          {formatTime(time)}
        </div>
        
        <div className="flex gap-4">
          <Button 
            size="lg" 
            variant={isRunning ? "outline" : "default"}
            onClick={() => setIsRunning(!isRunning)}
            className="w-32 h-14 text-lg font-bold"
          >
            {isRunning ? <><Pause className="w-5 h-5 mr-2" /> Pause</> : <><Play className="w-5 h-5 mr-2" /> Start</>}
          </Button>
          <Button 
            size="lg" 
            variant="secondary"
            onClick={() => { setTime(0); setIsRunning(false); }}
            className="w-32 h-14 text-lg font-bold"
          >
            <RotateCcw className="w-5 h-5 mr-2" /> Reset
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
