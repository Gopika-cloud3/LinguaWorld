export type LanguageCode = string;

export interface Language {
  code: LanguageCode;
  name: string;
  nativeName: string;
  rtl: boolean;
  writingSystem:
    | "alphabetic"
    | "syllabary"
    | "abugida"
    | "abjad"
    | "logographic"
    | "featural";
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

export type LocalizedText = Record<LanguageCode, string>;

export interface LocalizedEntry {
  text: string;
  transliteration?: string;
  pronunciation?: string;
  audioUrl?: string;
}

export type CharacterAnimationState = "idle" | "wave" | "talk" | "nod";

export interface CharacterConfig {
  id: string;
  name: string;
  role: string;
  position: [number, number, number];
  accentColor: string;
  outfitColor: string;
  skinColor: string;
  initialNodeId: string;
}

export type PropShape =
  | "cup"
  | "croissant"
  | "table"
  | "board"
  | "machine"
  | "armchair"
  | "bookshelf"
  | "teapot"
  | "desk"
  | "globe"
  | "stall"
  | "basket"
  | "lamp"
  | "book"
  | "plate"
  | "candle"
  | "suitcase"
  | "ticket";

export interface InteractivePropConfig {
  id: string;
  name: LocalizedText;
  shape: PropShape;
  position: [number, number, number];
  color: string;
  vocabularyId: string;
  knowledgeTopicId?: string;
}

export interface SceneTheme {
  floorColor: string;
  wallColor: string;
  ambientColor: string;
  skyColor: string;
  accentColor: string;
}

export interface LocationSceneConfig {
  locationId: string;
  theme: SceneTheme;
  character: CharacterConfig;
  props: InteractivePropConfig[];
}

export interface MultilingualVocabItem {
  id: string;
  partOfSpeech: string;
  entries: Record<LanguageCode, LocalizedEntry>;
  exampleSentences?: Record<LanguageCode, string>;
  grammarTopicId?: string;
}

export interface ScriptedDialogueOption {
  id: string;
  text: LocalizedText;
  nextNodeId: string | null;
}

export interface ScriptedDialogueNode {
  id: string;
  characterId: string;
  animation: CharacterAnimationState;
  lines: Record<LanguageCode, LocalizedEntry>;
  grammarNote?: LocalizedText;
  options: ScriptedDialogueOption[];
}

export interface MultilingualKnowledgeTopic {
  id: string;
  category: string;
  title: LocalizedText;
  description: LocalizedText;
  relatedTopicIds: string[];
}