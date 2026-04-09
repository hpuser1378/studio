"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { FileCode, Eye, Code } from "lucide-react"

export function MarkdownPreview() {
  const [markdown, setMarkdown] = useState("# Hello World\n\nStart typing **markdown** here to see the preview.\n\n- Lists\n- Links [google.com](https://google.com)\n- And more!")

  // Simple renderer for prototype (in production use a library like 'marked')
  const simpleRender = (text: string) => {
    return text
      .replace(/^# (.*$)/gim, '<h1 class="text-3xl font-bold mb-4">$1</h1>')
      .replace(/^## (.*$)/gim, '<h2 class="text-2xl font-bold mb-3">$1</h2>')
      .replace(/^\> (.*$)/gim, '<blockquote class="border-l-4 pl-4 italic my-4">$1</blockquote>')
      .replace(/\*\*(.*)\*\*/gim, '<strong>$1</strong>')
      .replace(/\*(.*)\*/gim, '<em>$1</em>')
      .replace(/!\[(.*?)\]\((.*?)\)/gim, "<img alt='$1' src='$2' />")
      .replace(/\[(.*?)\]\((.*?)\)/gim, "<a class='text-primary hover:underline' href='$2'>$1</a>")
      .replace(/\n$/gim, '<br />')
  }

  return (
    <Card className="max-w-6xl mx-auto shadow-lg h-full">
      <CardHeader>
        <div className="flex items-center gap-3 mb-2">
          <FileCode className="w-5 h-5 text-primary" />
          <CardTitle>MarkDown Lab</CardTitle>
        </div>
        <CardDescription>Compose markdown content and see live HTML rendering.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 h-[600px]">
          <div className="flex flex-col space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted-foreground px-2">
              <Code className="w-3 h-3" /> Editor
            </div>
            <Textarea 
              className="flex-1 font-mono text-sm p-4 resize-none focus-visible:ring-primary/20"
              value={markdown}
              onChange={(e) => setMarkdown(e.target.value)}
            />
          </div>
          <div className="flex flex-col space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted-foreground px-2">
              <Eye className="w-3 h-3" /> Preview
            </div>
            <div className="flex-1 bg-muted/30 p-8 rounded-xl border overflow-y-auto prose prose-sm dark:prose-invert max-w-none">
              <div dangerouslySetInnerHTML={{ __html: simpleRender(markdown) }} />
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
