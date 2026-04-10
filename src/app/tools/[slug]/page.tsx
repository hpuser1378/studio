"use client"

import { use } from "react"
import { TOOLS } from "@/lib/tools-data"
import { notFound } from "next/navigation"
import { UnitConverter } from "@/components/tools/UnitConverter"
import { AIEnhancer } from "@/components/tools/AIEnhancer"
import { Calculator } from "@/components/tools/Calculator"
import { TextFormatter } from "@/components/tools/TextFormatter"
import { PasswordGenerator } from "@/components/tools/PasswordGenerator"
import { WordCounter } from "@/components/tools/WordCounter"
import { Base64Tools } from "@/components/tools/Base64Tools"
import { JsonFormatter } from "@/components/tools/JsonFormatter"
import { ColorConverter } from "@/components/tools/ColorConverter"
import { UrlTools } from "@/components/tools/UrlTools"
import { MarkdownPreview } from "@/components/tools/MarkdownPreview"
import { QrGenerator } from "@/components/tools/QrGenerator"
import { Timer } from "@/components/tools/Timer"
import { LoremIpsum } from "@/components/tools/LoremIpsum"
import { AgeCalculator } from "@/components/tools/AgeCalculator"
import { BmiCalculator } from "@/components/tools/BmiCalculator"
import { AspectRatio } from "@/components/tools/AspectRatio"

// NEW TOOLS
import { UuidGenerator } from "@/components/tools/UuidGenerator"
import { HashGenerator } from "@/components/tools/HashGenerator"
import { UnixTimestamp } from "@/components/tools/UnixTimestamp"
import { HtmlEntities } from "@/components/tools/HtmlEntities"
import { JwtDecoder } from "@/components/tools/JwtDecoder"
import { LineSorter } from "@/components/tools/LineSorter"
import { DuplicateRemover } from "@/components/tools/DuplicateRemover"
import { FindReplace } from "@/components/tools/FindReplace"
import { TextReverser } from "@/components/tools/TextReverser"
import { MarkdownTable } from "@/components/tools/MarkdownTable"
import { BinaryText } from "@/components/tools/BinaryText"
import { PercentageCalculator } from "@/components/tools/PercentageCalculator"
import { LoanCalculator } from "@/components/tools/LoanCalculator"
import { TipCalculator } from "@/components/tools/TipCalculator"
import { RandomNumber } from "@/components/tools/RandomNumber"
import { ListRandomizer } from "@/components/tools/ListRandomizer"
import { CssShadow } from "@/components/tools/CssShadow"
import { CssRadius } from "@/components/tools/CssRadius"
import { ContrastChecker } from "@/components/tools/ContrastChecker"
import { MorseCode } from "@/components/tools/MorseCode"
import { HttpStatusExplorer } from "@/components/tools/HttpStatusExplorer"
import { GitCommands } from "@/components/tools/GitCommands"
import { SvgPreview } from "@/components/tools/SvgPreview"
import { Base64Image } from "@/components/tools/Base64Image"
import { UrlParser } from "@/components/tools/UrlParser"
import { IpLookup } from "@/components/tools/IpLookup"
import { DpiCalculator } from "@/components/tools/DpiCalculator"
import { RegExTester } from "@/components/tools/RegExTester"
import { TimezoneConverter } from "@/components/tools/TimezoneConverter"
import { CharacterMap } from "@/components/tools/CharacterMap"

import { Button } from "@/components/ui/button"
import { ChevronLeft, Star, History, Share2 } from "lucide-react"
import Link from "next/link"

export default function ToolPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params)
  const tool = TOOLS.find(t => t.slug === slug)

  if (!tool) return notFound()

  const ToolComponent = () => {
    switch (tool.slug) {
      case 'unit-converter': return <UnitConverter />
      case 'ai-enhancer': return <AIEnhancer />
      case 'calculator': return <Calculator />
      case 'text-formatter': return <TextFormatter />
      case 'password-generator': return <PasswordGenerator />
      case 'word-counter': return <WordCounter />
      case 'base64-tools': return <Base64Tools />
      case 'json-formatter': return <JsonFormatter />
      case 'color-converter': return <ColorConverter />
      case 'url-tools': return <UrlTools />
      case 'markdown-preview': return <MarkdownPreview />
      case 'qr-generator': return <QrGenerator />
      case 'timer': return <Timer />
      case 'lorem-ipsum': return <LoremIpsum />
      case 'age-calculator': return <AgeCalculator />
      case 'bmi-calculator': return <BmiCalculator />
      case 'aspect-ratio': return <AspectRatio />
      
      // NEW TOOLS ROUTING
      case 'uuid-generator': return <UuidGenerator />
      case 'hash-generator': return <HashGenerator />
      case 'unix-timestamp': return <UnixTimestamp />
      case 'html-entities': return <HtmlEntities />
      case 'jwt-decoder': return <JwtDecoder />
      case 'line-sorter': return <LineSorter />
      case 'duplicate-remover': return <DuplicateRemover />
      case 'find-replace': return <FindReplace />
      case 'text-reverser': return <TextReverser />
      case 'markdown-table': return <MarkdownTable />
      case 'binary-text': return <BinaryText />
      case 'percentage-calculator': return <PercentageCalculator />
      case 'loan-calculator': return <LoanCalculator />
      case 'tip-calculator': return <TipCalculator />
      case 'random-number': return <RandomNumber />
      case 'list-randomizer': return <ListRandomizer />
      case 'css-shadow': return <CssShadow />
      case 'css-radius': return <CssRadius />
      case 'contrast-checker': return <ContrastChecker />
      case 'morse-code': return <MorseCode />
      case 'http-status': return <HttpStatusExplorer />
      case 'git-commands': return <GitCommands />
      case 'svg-preview': return <SvgPreview />
      case 'base64-image': return <Base64Image />
      case 'url-parser': return <UrlParser />
      case 'ip-info': return <IpLookup />
      case 'dpi-calculator': return <DpiCalculator />
      case 'regex-tester': return <RegExTester />
      case 'timezone-converter': return <TimezoneConverter />
      case 'character-map': return <CharacterMap />

      default: return (
        <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
          <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center mb-4">
            <tool.icon className="w-10 h-10 text-muted-foreground" />
          </div>
          <h2 className="text-2xl font-bold">{tool.name} is coming soon</h2>
          <p className="text-muted-foreground max-w-md">Our team is working hard to bring this professional utility to SmartTools Pro. Stay tuned for updates!</p>
          <Button asChild className="mt-4">
            <Link href="/">Back to Dashboard</Link>
          </Button>
        </div>
      )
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

      <div className="bg-card/50 rounded-2xl p-4 md:p-8 min-h-[400px]">
        <ToolComponent />
      </div>
    </div>
  )
}
