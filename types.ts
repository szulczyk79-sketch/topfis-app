
// FIX: Moved the AIStudio interface into the global scope to resolve declaration conflicts.
declare global {
  interface AIStudio {
    hasSelectedApiKey: () => Promise<boolean>;
    openSelectKey: () => Promise<void>;
  }

  interface Window {
    aistudio?: AIStudio;
  }
}

export interface GeneratedImage {
  id: string;
  prompt: string;
  base64Image: string;
  createdAt: Date;
  negativePrompt?: string;
  metaToken?: string;
  artisticStyle?: string;
  artist?: string; // New field for Artist
  depressionSituation?: string; // New field for Depression Situation
  clothingStyle?: string;
  shotType?: string;
  shadowStyle?: string;
  extremeShadow?: string;
  colorStyle?: string;
  cinematicStyle?: string;
  videoGameStyle?: string;
  // Body shape
  gender?: string;
  height?: string;
  age?: string;
  muscleMass?: string;
  bodyFat?: string;
  specialFeatures?: string;
  // Interactive body shape values (0-100)
  bust?: number;
  waist?: number;
  hips?: number;
  buttocks?: number;
  thighs?: number;
  upperArms?: number;
  shoulders?: number; // New field
}

export interface Suggestion {
  title: string;
  prompt: string;
}

export interface PromptSuggestion {
  suggestion: string;
  type: 'detail' | 'action' | 'setting' | 'style' | 'surreal';
  description: string;
}