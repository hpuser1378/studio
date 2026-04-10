"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Globe, Search } from "lucide-react"

const STATUS_CODES = [
  { code: 200, label: "OK", desc: "The request has succeeded." },
  { code: 201, label: "Created", desc: "The request succeeded and a new resource was created." },
  { code: 204, label: "No Content", desc: "The request succeeded but there is no content to return." },
  { code: 301, label: "Moved Permanently", desc: "The URL of the requested resource has been changed permanently." },
  { code: 400, label: "Bad Request", desc: "The server could not understand the request due to invalid syntax." },
  { code: 401, label: "Unauthorized", desc: "The client must authenticate itself to get the requested response." },
  { code: 403, label: "Forbidden", desc: "The client does not have access rights to the content." },
  { code: 404, label: "Not Found", desc: "The server cannot find the requested resource." },
  { code: 500, label: "Internal Server Error", desc: "The server encountered a condition it didn't know how to handle." },
  { code: 502, label: "Bad Gateway", desc: "The server received an invalid response while working as a gateway." },
  { code: 503, label: "Service Unavailable", desc: "The server is not ready to handle the request." }
];

export function HttpStatusExplorer() {
  const [search, setSearch] = useState("")

  const filtered = STATUS_CODES.filter(s => 
    s.code.toString().includes(search) || 
    s.label.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Card className="max-w-4xl mx-auto shadow-lg">
      <CardHeader>
        <div className="flex items-center gap-3 mb-2">
          <Globe className="w-5 h-5 text-primary" />
          <CardTitle>HTTP Explorer</CardTitle>
        </div>
        <CardDescription>Search and explore HTTP response status codes and their meanings.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search by code or name..." className="pl-10" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>

        <div className="grid gap-3">
          {filtered.map(s => (
            <div key={s.code} className="p-4 bg-muted/30 rounded-xl border flex gap-4 items-start group hover:border-primary/50 transition-colors">
              <div className="w-16 h-10 rounded-lg bg-primary/10 text-primary font-bold flex items-center justify-center shrink-0">{s.code}</div>
              <div className="space-y-1">
                <div className="font-bold text-lg">{s.label}</div>
                <p className="text-sm text-muted-foreground">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
