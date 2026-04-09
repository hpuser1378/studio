import { Calculator, RefreshCw, Type, Sparkles, Key, FileText, Code2, Image as ImageIcon, Ruler, Zap } from 'lucide-react';

export type ToolCategory = 'General' | 'Text' | 'Conversion' | 'Developer' | 'Utility' | 'AI';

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
];

export const CATEGORIES: ToolCategory[] = ['General', 'Text', 'Conversion', 'Developer', 'Utility', 'AI'];
