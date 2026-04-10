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
  Ruler,
  Hash,
  Fingerprint,
  Calendar,
  Globe,
  Binary,
  Shield,
  Table,
  Terminal,
  Percent,
  Coins,
  Receipt,
  Shuffle,
  ListOrdered,
  Search,
  Undo2,
  FileSearch,
  Box,
  Layers,
  Contrast,
  Dot,
  Cloud,
  Monitor,
  Database,
  Info,
  GitBranch,
  Network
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
  // Existing 17 Tools
  { id: 'basic-calculator', name: 'Quick Calc', description: 'Basic arithmetic calculator.', icon: Calculator, category: 'General', slug: 'calculator' },
  { id: 'unit-converter', name: 'Unit Pro', description: 'Convert length, weight, and temp.', icon: Ruler, category: 'Conversion', slug: 'unit-converter' },
  { id: 'text-enhancer', name: 'AI Text Enhancer', description: 'AI rephrasing and summarization.', icon: Sparkles, category: 'AI', slug: 'ai-enhancer' },
  { id: 'text-case', name: 'Text Formatter', description: 'Switch between various text cases.', icon: Type, category: 'Text', slug: 'text-formatter' },
  { id: 'password-gen', name: 'Vault Key', description: 'Secure randomized password generator.', icon: Key, category: 'Developer', slug: 'password-generator' },
  { id: 'word-counter', name: 'Linguist', description: 'Detailed word and character statistics.', icon: FileText, category: 'Text', slug: 'word-counter' },
  { id: 'base64', name: 'Data Coder', description: 'Base64 encoding and decoding.', icon: Code2, category: 'Developer', slug: 'base64-tools' },
  { id: 'json-formatter', name: 'JSON Beautifier', description: 'Format and minify JSON data.', icon: FileJson, category: 'Developer', slug: 'json-formatter' },
  { id: 'color-converter', name: 'Chroma Studio', description: 'HEX, RGB, and HSL conversion.', icon: Palette, category: 'Design', slug: 'color-converter' },
  { id: 'url-tools', name: 'URL Encoder', description: 'Safe URL encoding and decoding.', icon: LinkIcon, category: 'Developer', slug: 'url-tools' },
  { id: 'markdown-preview', name: 'MarkDown Lab', description: 'Live markdown editing and preview.', icon: FileCode, category: 'Text', slug: 'markdown-preview' },
  { id: 'qr-generator', name: 'QR Master', description: 'Generate custom QR codes instantly.', icon: QrCode, category: 'Utility', slug: 'qr-generator' },
  { id: 'stopwatch-timer', name: 'Precision Timer', description: 'Stopwatch and countdown utility.', icon: Clock, category: 'Utility', slug: 'timer' },
  { id: 'lorem-ipsum', name: 'Lorem Gen', description: 'Placeholder text generation.', icon: Languages, category: 'Text', slug: 'lorem-ipsum' },
  { id: 'age-calculator', name: 'Chronos Age', description: 'Exact age and birthday details.', icon: CalendarDays, category: 'Utility', slug: 'age-calculator' },
  { id: 'bmi-calc', name: 'Health BMI', description: 'Body Mass Index tracking.', icon: Dumbbell, category: 'Utility', slug: 'bmi-calculator' },
  { id: 'aspect-ratio', name: 'Ratio Pro', description: 'Consistency for design assets.', icon: RatioIcon, category: 'Design', slug: 'aspect-ratio' },

  // 30 NEW TOOLS
  // Developer
  { id: 'uuid-gen', name: 'UUID Generator', description: 'Generate v4 UUIDs for development.', icon: Fingerprint, category: 'Developer', slug: 'uuid-generator' },
  { id: 'hash-gen', name: 'Hash Generator', description: 'SHA-256 and MD5 hash generation.', icon: Hash, category: 'Developer', slug: 'hash-generator' },
  { id: 'unix-timestamp', name: 'Unix Converter', description: 'Epoch time to human readable conversion.', icon: Calendar, category: 'Developer', slug: 'unix-timestamp' },
  { id: 'html-entities', name: 'HTML Entities', description: 'Encode or decode HTML entities safely.', icon: Code2, category: 'Developer', slug: 'html-entities' },
  { id: 'jwt-decoder', name: 'JWT Decoder', description: 'Inspect JWT tokens and payloads.', icon: Shield, category: 'Developer', slug: 'jwt-decoder' },
  { id: 'regex-tester', name: 'RegEx Tester', description: 'Test regular expressions in real-time.', icon: Search, category: 'Developer', slug: 'regex-tester' },
  { id: 'http-status', name: 'HTTP Explorer', description: 'Browse and search HTTP status codes.', icon: Globe, category: 'Developer', slug: 'http-status' },
  { id: 'git-commands', name: 'Git Cheat Sheet', description: 'Quick reference for common Git commands.', icon: GitBranch, category: 'Developer', slug: 'git-commands' },
  { id: 'url-parser', name: 'URL Parser', description: 'Break down complex URLs into parts.', icon: Network, category: 'Developer', slug: 'url-parser' },

  // Text
  { id: 'line-sorter', name: 'Line Sorter', description: 'Sort text lines alphabetically or numerically.', icon: ListOrdered, category: 'Text', slug: 'line-sorter' },
  { id: 'duplicate-remover', name: 'Dup Remover', description: 'Clean lists by removing duplicate lines.', icon: Search, category: 'Text', slug: 'duplicate-remover' },
  { id: 'find-replace', name: 'Find & Replace', description: 'Global search and replace for text blocks.', icon: FileSearch, category: 'Text', slug: 'find-replace' },
  { id: 'text-reverser', name: 'Text Reverser', description: 'Flip text or lines backwards.', icon: Undo2, category: 'Text', slug: 'text-reverser' },
  { id: 'markdown-table', name: 'Table Gen', description: 'Create markdown tables visually.', icon: Table, category: 'Text', slug: 'markdown-table' },
  { id: 'binary-text', name: 'Binary Text', description: 'Convert text to binary and vice versa.', icon: Binary, category: 'Text', slug: 'binary-text' },

  // Math
  { id: 'percentage-calc', name: 'Percent Pro', description: 'Calculate percentages and growth.', icon: Percent, category: 'Utility', slug: 'percentage-calculator' },
  { id: 'loan-calc', name: 'Loan Pro', description: 'Calculate monthly loan installments.', icon: Coins, category: 'Utility', slug: 'loan-calculator' },
  { id: 'tip-calc', name: 'Tip Guide', description: 'Calculate tips and split bills.', icon: Receipt, category: 'Utility', slug: 'tip-calculator' },
  { id: 'random-number', name: 'Num Random', description: 'Generate random numbers in a range.', icon: Shuffle, category: 'Utility', slug: 'random-number' },
  { id: 'list-randomizer', name: 'List Shuffler', description: 'Randomly sort items in a list.', icon: Shuffle, category: 'Utility', slug: 'list-randomizer' },

  // Design
  { id: 'css-shadow', name: 'Shadow Maker', description: 'Visually generate CSS box shadows.', icon: Layers, category: 'Design', slug: 'css-shadow' },
  { id: 'css-radius', name: 'Radius Maker', description: 'CSS border radius playground.', icon: Box, category: 'Design', slug: 'css-radius' },
  { id: 'contrast-checker', name: 'Contrast Pro', description: 'WCAG compliance checker for colors.', icon: Contrast, category: 'Design', slug: 'contrast-checker' },
  { id: 'svg-preview', name: 'SVG Viewer', description: 'Preview and optimize SVG code.', icon: Dot, category: 'Design', slug: 'svg-preview' },
  { id: 'base64-image', name: 'Image 64', description: 'Convert images to Base64 strings.', icon: Database, category: 'Design', slug: 'base64-image' },

  // Utility (Remaining)
  { id: 'timezone-calc', name: 'Zone Sync', description: 'Convert times across global timezones.', icon: Globe, category: 'Utility', slug: 'timezone-converter' },
  { id: 'morse-code', name: 'Morse Link', description: 'Encode or decode Morse code.', icon: Dot, category: 'Utility', slug: 'morse-code' },
  { id: 'ip-info', name: 'IP Finder', description: 'Basic network and IP information.', icon: Network, category: 'Utility', slug: 'ip-info' },
  { id: 'character-map', name: 'Char Library', description: 'Browse special characters and symbols.', icon: Info, category: 'Utility', slug: 'character-map' },
  { id: 'dpi-calc', name: 'PPI Calc', description: 'Calculate screen pixel density.', icon: Monitor, category: 'Utility', slug: 'dpi-calculator' },
];

export const CATEGORIES: ToolCategory[] = ['General', 'Text', 'Conversion', 'Developer', 'Utility', 'AI', 'Design'];
