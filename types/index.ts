export interface Language {
  name: string;
  color: string;
  icon: string; // SVG path data
  category: 'compiled' | 'interpreted' | 'markup' | 'query' | 'functional';
  paradigm: string;
  year: number;
}

export interface Tool {
  name: string;
  icon: string;
  category: 'editor' | 'framework' | 'runtime' | 'database' | 'devops' | 'design';
}

export interface Platform {
  name: 'Web' | 'Mobile' | 'Desktop' | 'Embedded' | 'Cloud' | 'CLI';
  icon: string;
}

export interface DeveloperType {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  accent: string;
  secondaryAccent: string;
  languages: string[]; // language names
  tools: string[];     // tool names
  platforms: Platform[];
  traits: string[];
  stack: string;       // e.g. "MERN", "Swift + Xcode"
  powerMove: string;   // their signature skill
}
