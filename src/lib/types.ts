export type LanguageCode = string;

export interface Language {
  code: LanguageCode;
  name: string;
  nativeName: string;
  rtl: boolean;
  writingSystem: "alphabetic" | "syllabary" | "abugida" | "abjad" | "logographic";
}

export interface Location {
  id: string;
  name: string;
  description: string;
  position: { x: number; y: number; z: number };
  thumbnail?: string;
  tags: string[];
}

export interface VocabularyItem {
  id: string;
  word: string;
  translation: string;
  partOfSpeech: string;
  pronunciation?: string;
  audioUrl?: string;
  exampleSentence?: string;
}

export interface DialogueNode {
  id: string;
  characterId: string;
  text: string;
  translation?: string;
  audioUrl?: string;
  options: DialogueOption[];
}

export interface DialogueOption {
  id: string;
  text: string;
  nextNodeId: string | null;
}

export interface GrammarTopic {
  id: string;
  title: string;
  explanation: string;
  examples: Array<{ sentence: string; translation: string }>;
}

export interface KnowledgeTopic {
  id: string;
  title: string;
  description: string;
  category: string;
  relatedTopicIds: string[];
}

export interface AppState {
  learningLanguage: LanguageCode | null;
  explanationLanguage: LanguageCode | null;
  currentLocation: string | null;
  isWorldView: boolean;
  setLearningLanguage: (code: LanguageCode) => void;
  setExplanationLanguage: (code: LanguageCode) => void;
  setCurrentLocation: (id: string | null) => void;
  setWorldView: (isWorldView: boolean) => void;
}