import { 
  Calculator, 
  Dumbbell, 
  Coins, 
  RefreshCw, 
  DollarSign, 
  Thermometer, 
  Globe, 
  Type, 
  FileText, 
  GitCompare, 
  QrCode, 
  Key, 
  Timer, 
  Scaling, 
  Crop, 
  Pipette, 
  Image as ImageIcon,
  Sigma
} from 'lucide-react';

export type ToolCategory = 'General' | 'Text' | 'Conversion' | 'Developer' | 'Utility' | 'AI' | 'Design' | 'Finance' | 'Health' | 'Image';

export interface Tool {
  id: string;
  name: string;
  description: string;
  icon: any;
  category: ToolCategory;
  slug: string;
}

export const TOOLS: Tool[] = [
  { id: '1', name: 'Basic Calculator', description: 'Simple arithmetic operations for daily calculations.', icon: Calculator, category: 'General', slug: 'basic-calculator' },
  { id: '2', name: 'Scientific Calculator', description: 'Advanced mathematical functions including trigonometry and logarithms.', icon: Sigma, category: 'General', slug: 'scientific-calculator' },
  { id: '3', name: 'BMI Calculator', description: 'Calculate Body Mass Index to track physical health.', icon: Dumbbell, category: 'Health', slug: 'bmi-calculator' },
  { id: '4', name: 'Loan Calculator', description: 'Estimate monthly loan repayments and total interest.', icon: Coins, category: 'Finance', slug: 'loan-calculator' },
  { id: '5', name: 'Unit Converter', description: 'Convert between length, weight, and volume systems.', icon: RefreshCw, category: 'Conversion', slug: 'unit-converter' },
  { id: '6', name: 'Currency Converter', description: 'Quick currency exchange estimates for global travelers.', icon: DollarSign, category: 'Conversion', slug: 'currency-converter' },
  { id: '7', name: 'Temperature Converter', description: 'Switch between Celsius, Fahrenheit, and Kelvin.', icon: Thermometer, category: 'Conversion', slug: 'temperature-converter' },
  { id: '8', name: 'Time Zone Converter', description: 'Sync meetings across different global time zones.', icon: Globe, category: 'Conversion', slug: 'timezone-converter' },
  { id: '9', name: 'Case Converter', description: 'Change text casing to UPPER, lower, camelCase, and more.', icon: Type, category: 'Text', slug: 'case-converter' },
  { id: '10', name: 'Word Counter', description: 'Real-time word, character, and reading time statistics.', icon: FileText, category: 'Text', slug: 'word-counter' },
  { id: '11', name: 'Text Diff', description: 'Compare two text blocks and find differences instantly.', icon: GitCompare, category: 'Text', slug: 'text-diff' },
  { id: '12', name: 'QR Code Generator', description: 'Create custom QR codes for URLs and plain text.', icon: QrCode, category: 'Utility', slug: 'qr-generator' },
  { id: '13', name: 'Password Generator', description: 'Generate cryptographically secure passwords locally.', icon: Key, category: 'Utility', slug: 'password-generator' },
  { id: '14', name: 'Timer & Stopwatch', description: 'Precision time tracking for professional tasks.', icon: Timer, category: 'Utility', slug: 'timer' },
  { id: '15', name: 'Image Resizer', description: 'Resize images to custom dimensions while maintaining quality.', icon: Scaling, category: 'Image', slug: 'image-resizer' },
  { id: '16', name: 'Image Cropper', description: 'Crop visual assets to specific aspect ratios or areas.', icon: Crop, category: 'Image', slug: 'image-cropper' },
  { id: '17', name: 'Color Extractor', description: 'Identify dominant colors from any image file.', icon: Pipette, category: 'Image', slug: 'color-extractor' },
  { id: '18', name: 'Image Filters', description: 'Apply professional filters like Grayscale, Sepia, and Blur.', icon: ImageIcon, category: 'Image', slug: 'image-filters' },
];

export const CATEGORIES: ToolCategory[] = ['General', 'Text', 'Conversion', 'Developer', 'Utility', 'AI', 'Design', 'Finance', 'Health', 'Image'];
