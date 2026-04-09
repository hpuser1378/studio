import { 
  Calculator, 
  RefreshCw, 
  Type, 
  Sparkles, 
  Key, 
  FileText, 
  Code2, 
  FileJson, 
  Palette, 
  Link as LinkIcon, 
  FileCode, 
  QrCode, 
  Clock, 
  Languages, 
  CalendarDays, 
  Dumbbell, 
  Scaling as RatioIcon,
  Ruler
} from 'lucide-react';

export type ToolCategory = 'General' | 'Text' | 'Conversion' | 'Developer' | 'Utility' | 'AI' | 'Design';

export interface Tool {
  id: string;
  name: string;
  description: string;
  icon: any;
  category: ToolCategory;
  slug: string;
}

export const TOOLS: Tool[] = [
  {
    id: 'basic-calculator',
    name: 'Quick Calc',
    description: 'A professional basic arithmetic calculator for daily tasks.',
    icon: Calculator,
    category: 'General',
    slug: 'calculator',
  },
  {
    id: 'unit-converter',
    name: 'Unit Pro',
    description: 'Fast and accurate conversion between length, weight, and temp.',
    icon: Ruler,
    category: 'Conversion',
    slug: 'unit-converter',
  },
  {
    id: 'text-enhancer',
    name: 'AI Text Enhancer',
    description: 'Advanced AI-powered text rephrasing and summarization.',
    icon: Sparkles,
    category: 'AI',
    slug: 'ai-enhancer',
  },
  {
    id: 'text-case',
    name: 'Text Formatter',
    description: 'Quickly switch text between upper, lower, and title cases.',
    icon: Type,
    category: 'Text',
    slug: 'text-formatter',
  },
  {
    id: 'password-gen',
    name: 'Vault Key',
    description: 'Secure, randomized password generation with custom criteria.',
    icon: Key,
    category: 'Developer',
    slug: 'password-generator',
  },
  {
    id: 'word-counter',
    name: 'Linguist',
    description: 'Comprehensive word, character, and sentence analysis.',
    icon: FileText,
    category: 'Text',
    slug: 'word-counter',
  },
  {
    id: 'base64',
    name: 'Data Coder',
    description: 'Reliable Base64 encoding and decoding for web developers.',
    icon: Code2,
    category: 'Developer',
    slug: 'base64-tools',
  },
  {
    id: 'json-formatter',
    name: 'JSON Beautifier',
    description: 'Validate, format, and minify JSON data structures.',
    icon: FileJson,
    category: 'Developer',
    slug: 'json-formatter',
  },
  {
    id: 'color-converter',
    name: 'Chroma Studio',
    description: 'Convert between HEX, RGB, and HSL color formats.',
    icon: Palette,
    category: 'Design',
    slug: 'color-converter',
  },
  {
    id: 'url-tools',
    name: 'URL Encoder',
    description: 'Safe URL encoding and decoding for web addresses.',
    icon: LinkIcon,
    category: 'Developer',
    slug: 'url-tools',
  },
  {
    id: 'markdown-preview',
    name: 'MarkDown Lab',
    description: 'Real-time markdown editing and visual preview.',
    icon: FileCode,
    category: 'Text',
    slug: 'markdown-preview',
  },
  {
    id: 'qr-generator',
    name: 'QR Master',
    description: 'Generate custom QR codes for links and text instantly.',
    icon: QrCode,
    category: 'Utility',
    slug: 'qr-generator',
  },
  {
    id: 'stopwatch-timer',
    name: 'Precision Timer',
    description: 'High-accuracy stopwatch and countdown timer utility.',
    icon: Clock,
    category: 'Utility',
    slug: 'timer',
  },
  {
    id: 'lorem-ipsum',
    name: 'Lorem Gen',
    description: 'Professional placeholder text generation for designers.',
    icon: Languages,
    category: 'Text',
    slug: 'lorem-ipsum',
  },
  {
    id: 'age-calculator',
    name: 'Chronos Age',
    description: 'Calculate exact age and upcoming birthday details.',
    icon: CalendarDays,
    category: 'Utility',
    slug: 'age-calculator',
  },
  {
    id: 'bmi-calc',
    name: 'Health BMI',
    description: 'Quick Body Mass Index calculation for health tracking.',
    icon: Dumbbell,
    category: 'Utility',
    slug: 'bmi-calculator',
  },
  {
    id: 'aspect-ratio',
    name: 'Ratio Pro',
    description: 'Calculate consistent aspect ratios for design assets.',
    icon: RatioIcon,
    category: 'Design',
    slug: 'aspect-ratio',
  },
];

export const CATEGORIES: ToolCategory[] = ['General', 'Text', 'Conversion', 'Developer', 'Utility', 'AI', 'Design'];
