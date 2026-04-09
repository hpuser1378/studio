"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Sparkles, Loader2, Copy, Check } from "lucide-react"
import { aiPoweredTextEnhancer, type AiPoweredTextEnhancerOutput } from "@/ai/flows/ai-powered-text-enhancer-flow"
import { useToast } from "@/hooks/use-toast"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export function AIEnhancer() {
  const [input, setInput] = useState("")
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<AiPoweredTextEnhancerOutput | null>(null)
  const [copied, setCopied] = useState(false)
  const { toast } = useToast()

  const handleEnhance = async () => {
    if (!input.trim()) return
    setLoading(true)
    try {
      const output = await aiPoweredTextEnhancer({ text: input })
      setResult(output)
    } catch (err) {
      toast({
        variant: "destructive",
        title: "AI error",
        description: "Failed to enhance text. Please try again."
      })
    } finally {
      setLoading(false)
    }
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <Card className="max-w-4xl mx-auto shadow-2xl border-accent/20">
      <CardHeader className="border-b bg-accent/5">
        <div className="flex items-center gap-3 mb-2">
          <Sparkles className="w-6 h-6 text-accent animate-pulse" />
          <CardTitle className="text-xl">AI Text Enhancer</CardTitle>
        </div>
        <CardDescription>
          Transform your writing with professional AI-powered rephrasing and summarization.
        </CardDescription>
      </CardHeader>
      <CardContent className="p-6 space-y-6">
        <div className="space-y-2">
          <label className="text-sm font-semibold text-muted-foreground">Original Text</label>
          <Textarea 
            placeholder="Paste your text here to enhance..." 
            className="min-h-[160px] resize-none focus-visible:ring-accent"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <div className="flex justify-between items-center pt-2">
            <span className="text-xs text-muted-foreground">{input.length} characters</span>
            <Button 
              onClick={handleEnhance} 
              disabled={loading || !input.trim()}
              className="bg-accent hover:bg-accent/90 text-white"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Sparkles className="w-4 h-4 mr-2" />}
              Enhance Content
            </Button>
          </div>
        </div>

        {result && (
          <div className="space-y-4 pt-4 border-t">
            <div className="p-4 bg-muted/30 rounded-lg border border-border/50">
              <h4 className="text-xs font-bold text-accent uppercase tracking-wider mb-2">Analysis</h4>
              <p className="text-sm text-muted-foreground italic leading-relaxed">{result.analysis}</p>
            </div>

            <Tabs defaultValue="rephrased" className="w-full">
              <TabsList className="w-full justify-start border-b rounded-none bg-transparent h-auto p-0 mb-4">
                {result.rephrasedText && (
                  <TabsTrigger 
                    value="rephrased" 
                    className="rounded-none border-b-2 border-transparent data-[state=active]:border-accent data-[state=active]:bg-transparent px-4 py-2"
                  >
                    Enhanced Version
                  </TabsTrigger>
                )}
                {result.summary && (
                  <TabsTrigger 
                    value="summary"
                    className="rounded-none border-b-2 border-transparent data-[state=active]:border-accent data-[state=active]:bg-transparent px-4 py-2"
                  >
                    Executive Summary
                  </TabsTrigger>
                )}
              </TabsList>
              
              {result.rephrasedText && (
                <TabsContent value="rephrased" className="mt-0 relative">
                  <div className="p-5 bg-card border rounded-xl shadow-inner min-h-[120px]">
                    <p className="text-sm leading-relaxed whitespace-pre-wrap">{result.rephrasedText}</p>
                  </div>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="absolute top-2 right-2 hover:bg-accent/10"
                    onClick={() => copyToClipboard(result.rephrasedText!)}
                  >
                    {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                  </Button>
                </TabsContent>
              )}

              {result.summary && (
                <TabsContent value="summary" className="mt-0 relative">
                  <div className="p-5 bg-card border rounded-xl shadow-inner min-h-[100px]">
                    <p className="text-sm leading-relaxed whitespace-pre-wrap">{result.summary}</p>
                  </div>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="absolute top-2 right-2 hover:bg-accent/10"
                    onClick={() => copyToClipboard(result.summary!)}
                  >
                    {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                  </Button>
                </TabsContent>
              )}
            </Tabs>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
