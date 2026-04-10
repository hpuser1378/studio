"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { GitBranch, Search, Copy, Check } from "lucide-react"
import { Button } from "@/components/ui/button"

const COMMANDS = [
  { cmd: "git init", desc: "Initialize a new local Git repository." },
  { cmd: "git clone [url]", desc: "Download a repository from a URL." },
  { cmd: "git add [file]", desc: "Stage a file for the next commit." },
  { cmd: "git commit -m \"[msg]\"", desc: "Commit staged changes with a message." },
  { cmd: "git status", desc: "Check the status of your working directory." },
  { cmd: "git push", desc: "Upload local commits to a remote repository." },
  { cmd: "git pull", desc: "Fetch and merge changes from a remote repository." },
  { cmd: "git branch", desc: "List local branches." },
  { cmd: "git checkout [branch]", desc: "Switch to a different branch." },
  { cmd: "git merge [branch]", desc: "Merge a branch into the current one." },
  { cmd: "git remote -v", desc: "List remote repositories for this project." }
];

export function GitCommands() {
  const [search, setSearch] = useState("")
  const [copied, setCopied] = useState<string | null>(null)

  const handleCopy = (cmd: string) => {
    navigator.clipboard.writeText(cmd);
    setCopied(cmd);
    setTimeout(() => setCopied(null), 2000);
  }

  const filtered = COMMANDS.filter(c => 
    c.cmd.toLowerCase().includes(search.toLowerCase()) || 
    c.desc.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Card className="max-w-4xl mx-auto shadow-lg">
      <CardHeader>
        <div className="flex items-center gap-3 mb-2">
          <GitBranch className="w-5 h-5 text-primary" />
          <CardTitle>Git Cheat Sheet</CardTitle>
        </div>
        <CardDescription>A professional reference for common version control operations.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Find a command..." className="pl-10" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>

        <div className="grid gap-3">
          {filtered.map(c => (
            <div key={c.cmd} className="p-4 bg-muted/20 rounded-xl border flex flex-col sm:flex-row justify-between sm:items-center gap-3 group">
              <div className="space-y-1">
                <code className="text-sm font-bold text-primary bg-primary/5 px-2 py-0.5 rounded">{c.cmd}</code>
                <p className="text-xs text-muted-foreground">{c.desc}</p>
              </div>
              <Button size="sm" variant="ghost" onClick={() => handleCopy(c.cmd)} className="shrink-0">
                {copied === c.cmd ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
              </Button>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
