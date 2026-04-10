"use client"

import { use } from "react"
import { TOOLS } from "@/lib/tools-data"
import { notFound } from "next/navigation"
import { Button } from "@/components/ui/button"
import { ChevronLeft, Star, History, Share2 } from "lucide-react"
import Link from "next/link"

// Tool Component Imports
import { Calculator } from "@/components/tools/Calculator"
import { ScientificCalculator } from "@/components/tools/ScientificCalculator"
import { BmiCalculator } from "@/components/tools/BmiCalculator"
import { LoanCalculator } from "@/components/tools/LoanCalculator"
import { UnitConverter } from "@/components/tools/UnitConverter"
import { CurrencyConverter } from "@/components/tools/CurrencyConverter"
import { TemperatureConverter } from "@/components/tools/TemperatureConverter"
import { TimezoneConverter } from "@/components/tools/TimezoneConverter"
import { TextFormatter } from "@/components/tools/TextFormatter"
import { WordCounter } from "@/components/tools/WordCounter"
import { TextDiff } from "@/components/tools/TextDiff"
import { QrGenerator } from "@/components/tools/QrGenerator"
import { PasswordGenerator } from "@/components/tools/PasswordGenerator"
import { Timer } from "@/components/tools/Timer"
import { ImageResizer } from "@/components/tools/ImageResizer"
import { ImageCropper } from "@/components/tools/ImageCropper"
import { ColorExtractor } from "@/components/tools/ColorExtractor"
import { ImageFilters } from "@/components/tools/ImageFilters"

export default function ToolPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params)
  const tool = TOOLS.find(t => t.slug === slug)

  if (!tool) return notFound()

  const renderTool = () => {
    switch (slug) {
      case 'basic-calculator': return <Calculator />
      case 'scientific-calculator': return <ScientificCalculator />
      case 'bmi-calculator': return <BmiCalculator />
      case 'loan-calculator': return <LoanCalculator />
      case 'unit-converter': return <UnitConverter />
      case 'currency-converter': return <CurrencyConverter />
      case 'temperature-converter': return <TemperatureConverter />
      case 'timezone-converter': return <TimezoneConverter />
      case 'case-converter': return <TextFormatter />
      case 'word-counter': return <WordCounter />
      case 'text-diff': return <TextDiff />
      case 'qr-generator': return <QrGenerator />
      case 'password-generator': return <PasswordGenerator />
      case 'timer': return <Timer />
      case 'image-resizer': return <ImageResizer />
      case 'image-cropper': return <ImageCropper />
      case 'color-extractor': return <ColorExtractor />
      case 'image-filters': return <ImageFilters />
      default: return null
    }
  }

  return (
    <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Button variant="outline" size="icon" asChild className="rounded-full shadow-sm">
            <Link href="/">
              <ChevronLeft className="w-4 h-4" />
            </Link>
          </Button>
          <div className="space-y-0.5">
            <div className="flex items-center gap-2">
              <h1 className="text-3xl font-bold tracking-tight">{tool.name}</h1>
              <span className="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-[10px] font-bold uppercase">{tool.category}</span>
            </div>
            <p className="text-muted-foreground">{tool.description}</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" className="text-muted-foreground">
            <History className="w-4 h-4 mr-2" />
            History
          </Button>
          <Button variant="ghost" size="sm" className="text-muted-foreground">
            <Share2 className="w-4 h-4 mr-2" />
            Share
          </Button>
          <Button variant="outline" size="sm" className="border-yellow-200 text-yellow-600 hover:bg-yellow-50">
            <Star className="w-4 h-4 mr-2" />
            Add Favorite
          </Button>
        </div>
      </div>

      <div className="bg-card/30 rounded-2xl p-4 md:p-8 min-h-[500px]">
        {renderTool()}
      </div>
    </div>
  )
}
