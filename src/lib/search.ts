import { LOCATIONS } from "@/data/locations";
import { LOCATION_SCENES } from "@/data/location-scenes";
import { VOCABULARY } from "@/data/vocabulary";
import { DIALOGUE_NODES } from "@/data/dialogues";
import { KNOWLEDGE_TOPICS } from "@/data/knowledge";
import type { LanguageCode } from "@/lib/types";
import { resolveLocalizedEntry, resolveLocalizedText } from "@/lib/localization";

export type SearchResultKind =
  | "location"
  | "vocabulary"
  | "dialogue"
  | "knowledge";

export interface ContentSearchResult {
  id: string;
  kind: SearchResultKind;
  title: string;
  subtitle: string;
  locationId: string;
  locationName: string;
  propId?: string;
}

function getLocationName(locationId: string): string {
  return (
    LOCATIONS.find((loc) => loc.id === locationId)?.name ?? locationId
  );
}

function findPropForVocab(
  vocabId: string
): { locationId: string; propId: string } | undefined {
  for (const scene of Object.values(LOCATION_SCENES)) {
    const prop = scene.props.find((p) => p.vocabularyId === vocabId);
    if (prop) {
      return { locationId: scene.locationId, propId: prop.id };
    }
  }
  return undefined;
}

function findLocationForTopic(topicId: string): string {
  for (const scene of Object.values(LOCATION_SCENES)) {
    if (scene.props.some((p) => p.knowledgeTopicId === topicId)) {
      return scene.locationId;
    }
  }
  return "cafe";
}

function findLocationForCharacter(characterId: string): string {
  for (const scene of Object.values(LOCATION_SCENES)) {
    if (scene.character.id === characterId) {
      return scene.locationId;
    }
  }
  return "cafe";
}

export function searchContent(
  rawQuery: string,
  learningLanguage: LanguageCode = "en",
  explanationLanguage: LanguageCode = "en",
  limit = 12
): ContentSearchResult[] {
  const query = rawQuery.trim().toLowerCase();
  if (!query) return [];

  const results: ContentSearchResult[] = [];

  // 1. Locations
  for (const loc of LOCATIONS) {
    const hay = `${loc.name} ${loc.description} ${loc.tags.join(" ")}`.toLowerCase();
    if (hay.includes(query)) {
      results.push({
        id: `loc-${loc.id}`,
        kind: "location",
        title: loc.name,
        subtitle: loc.description,
        locationId: loc.id,
        locationName: loc.name,
      });
    }
  }

  // 2. Vocabulary
  for (const item of Object.values(VOCABULARY)) {
    const entryValues = Object.values(item.entries)
      .map((e) => `${e.text} ${e.transliteration ?? ""}`)
      .join(" ");
    const sentenceValues = item.exampleSentences
      ? Object.values(item.exampleSentences).join(" ")
      : "";
    if (`${item.id} ${entryValues} ${sentenceValues}`.toLowerCase().includes(query)) {
      const mapping = findPropForVocab(item.id);
      if (!mapping) continue;
      const learn = resolveLocalizedEntry(item.entries, learningLanguage);
      const explain = resolveLocalizedEntry(item.entries, explanationLanguage);
      results.push({
        id: `vocab-${item.id}`,
        kind: "vocabulary",
        title: learn.entry.text,
        subtitle:
          learningLanguage !== explanationLanguage
            ? `${explain.entry.text} · ${item.partOfSpeech}`
            : item.partOfSpeech,
        locationId: mapping.locationId,
        locationName: getLocationName(mapping.locationId),
        propId: mapping.propId,
      });
    }
  }

  // 3. Scripted Dialogues
  for (const node of Object.values(DIALOGUE_NODES)) {
    const lineValues = Object.values(node.lines)
      .map((l) => `${l.text} ${l.transliteration ?? ""}`)
      .join(" ");
    const noteValues = node.grammarNote
      ? Object.values(node.grammarNote).join(" ")
      : "";
    if (`${lineValues} ${noteValues}`.toLowerCase().includes(query)) {
      const locationId = findLocationForCharacter(node.characterId);
      const learn = resolveLocalizedEntry(node.lines, learningLanguage);
      results.push({
        id: `dlg-${node.id}`,
        kind: "dialogue",
        title: learn.entry.text,
        subtitle: `Dialogue in ${getLocationName(locationId)}`,
        locationId,
        locationName: getLocationName(locationId),
      });
    }
  }

  // 4. Knowledge Topics
  for (const topic of Object.values(KNOWLEDGE_TOPICS)) {
    const titleValues = Object.values(topic.title).join(" ");
    const descValues = Object.values(topic.description).join(" ");
    if (`${topic.category} ${titleValues} ${descValues}`.toLowerCase().includes(query)) {
      const locationId = findLocationForTopic(topic.id);
      const title = resolveLocalizedText(topic.title, explanationLanguage);
      results.push({
        id: `know-${topic.id}`,
        kind: "knowledge",
        title: title.text,
        subtitle: topic.category,
        locationId,
        locationName: getLocationName(locationId),
      });
    }
  }

  return results.slice(0, limit);
}
