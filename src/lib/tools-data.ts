import { 
  ShieldCheck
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

export const TOOLS: Tool[] = [];

export const CATEGORIES: ToolCategory[] = ['General', 'Text', 'Conversion', 'Developer', 'Utility', 'AI', 'Design'];
