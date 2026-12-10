export type EngineType = 'Unity' | 'Unreal Engine';

export interface CodeHighlight {
  title: string;
  language: 'csharp' | 'blueprint' | 'cpp' | 'python' | 'ini' | string;
  description: string;
  codeOrGraph: string;
  keyConcepts?: string[];
}

export interface DemoDownloadOption {
  platform: 'Windows' | 'macOS' | 'Linux';
  version: string;
  fileSize: string;
  fileName: string;
  downloadUrl: string;
  releaseDate: string;
}

export interface SystemRequirements {
  os: string;
  processor: string;
  memory: string;
  graphics: string;
  controls: string;
}

export interface PlayableDemoConfig {
  hasWebDemo: boolean;
  webDemoType: 'crab-swimming' | 'manta-gliding' | 'audio-sonar' | 'vr-gears' | 'technical-art';
  demoInstructions: string;
  downloadOptions?: DemoDownloadOption[];
  requirements?: SystemRequirements;
}

export interface GameplayVideoData {
  title: string;
  duration: string;
  timestamps?: Array<{ time: string; label: string; description: string }>;
}

export interface GalleryItem {
  url: string;
  caption: string;
  isBlueprintOrCode?: boolean;
}

export interface RoleContribution {
  category: string;
  items: string[];
  image?: string;
  imageCaption?: string;
  video?: string;
  videoCaption?: string;
  codeSnippet?: CodeHighlight;
  codeSnippets?: CodeHighlight[];
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  engine: EngineType;
  engineVersion: string;
  genre: string;
  role: string;
  teamSize: string;
  duration: string;
  context: string;
  shortDescription: string;
  cardDescription?: string;
  fullDescription: string;
  coverImage: string;
  gallery: GalleryItem[];
  tags: string[];
  homeTags?: string[];
  techStack: {
    category: string;
    items: string[];
  }[];
  codeHighlights: CodeHighlight[];
  architectureHighlights: Array<{
    title: string;
    explanation?: string;
    description?: string;
    points?: string[];
  }>;
  learnings: string[];
  challengesAndSolutions?: Array<{
    title: string;
    challenge: string;
    solution: string;
  }>;
  playableDemo: PlayableDemoConfig;
  gameplayVideo?: GameplayVideoData;
  externalLink?: string;
  videoEmbedUrl?: string;
  videoIsGif?: boolean;
  videoLoop?: boolean;
  creators?: { name: string; role: string }[];
  contributions?: RoleContribution[];
}

export interface CVExperience {
  role: string;
  organization: string;
  period: string;
  location: string;
  description: string[];
  tags: string[];
}

export interface CVEducation {
  degree: string;
  institution: string;
  period: string;
  location: string;
  details: string[];
  coursework?: string[];
}

export interface CVSkillCategory {
  category: string;
  skills: { name: string; level: 'Advanced' | 'Intermediate' | 'Proficient' | 'Learning' | 'Avanzato' | 'Intermedio' | 'Competente' | 'In studio' | string; icon?: string }[];
}
