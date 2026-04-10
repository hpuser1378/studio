"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { FileSearch, Replace } from "lucide-react"

export function FindReplace() {
  const [text, setText] = useState("")
  const [find, setFind] = useState("")
  const [replace, setReplace] = useState("")

  const handleReplace = () => {
    if (!find) return;
    const regex = new RegExp(find, 'g');
    setText(text.replace(regex, replace));
  }

  return (
    <Card className="max-w-4xl mx-auto shadow-lg">
      <CardHeader>
        <div className="flex items-center gap-3 mb-2">
          <FileSearch className="w-5 h-5 text-primary" />
          <CardTitle>Find & Replace</CardTitle>
        </div>
        <CardDescription>Global search and replace utility for large text blocks.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>Find</Label>
            <Input value={find} onChange={(e) => setFind(e.target.value)} placeholder="Text to search..." />
          </div>
          <div className="space-y-2">
            <Label>Replace With</Label>
            <Input value={replace} onChange={(e) => setReplace(e.target.value)} placeholder="Replacement text..." />
          </div>
        </div>

        <Textarea 
          placeholder="Paste your content here..." 
          className="min-h-[250px]"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        
        <Button onClick={handleReplace} className="w-full h-12 text-lg"><Replace className="w-5 h-5 mr-2" /> Execute Replacement</Button>
      </CardContent>
    </Card>
  )
}
