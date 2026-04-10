"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Table, Copy, Check, Plus, Minus } from "lucide-react"

export function MarkdownTable() {
  const [rows, setRows] = useState(3)
  const [cols, setCols] = useState(3)
  const [copied, setCopied] = useState(false)

  const generateTable = () => {
    let header = "| " + Array(cols).fill("Header").join(" | ") + " |\n";
    let divider = "| " + Array(cols).fill("---").join(" | ") + " |\n";
    let body = Array(rows).fill("| " + Array(cols).fill("Data").join(" | ") + " |").join("\n");
    return header + divider + body;
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(generateTable());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <Card className="max-w-4xl mx-auto shadow-lg">
      <CardHeader>
        <div className="flex items-center gap-3 mb-2">
          <Table className="w-5 h-5 text-primary" />
          <CardTitle>Markdown Table Generator</CardTitle>
        </div>
        <CardDescription>Quickly scaffolding tables for documentation and github readmes.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 bg-muted/20 p-6 rounded-2xl border">
          <div className="space-y-4">
            <Label>Columns: {cols}</Label>
            <div className="flex gap-2">
              <Button size="icon" variant="outline" onClick={() => setCols(Math.max(1, cols - 1))}><Minus className="w-4 h-4" /></Button>
              <Button size="icon" variant="outline" onClick={() => setCols(cols + 1)}><Plus className="w-4 h-4" /></Button>
            </div>
          </div>
          <div className="space-y-4">
            <Label>Rows: {rows}</Label>
            <div className="flex gap-2">
              <Button size="icon" variant="outline" onClick={() => setRows(Math.max(1, rows - 1))}><Minus className="w-4 h-4" /></Button>
              <Button size="icon" variant="outline" onClick={() => setRows(rows + 1)}><Plus className="w-4 h-4" /></Button>
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <Label className="text-xs uppercase font-bold text-muted-foreground">Preview</Label>
            <Button size="sm" variant="ghost" onClick={handleCopy}>
              {copied ? <Check className="w-4 h-4 text-green-500 mr-2" /> : <Copy className="w-4 h-4 mr-2" />}
              Copy Table Code
            </Button>
          </div>
          <div className="p-4 bg-muted font-mono text-xs overflow-x-auto border rounded-xl whitespace-pre">
            {generateTable()}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
