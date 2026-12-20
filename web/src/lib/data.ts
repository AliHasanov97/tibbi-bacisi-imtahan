import raw from "@/data/questions.json";
import rawOpen from "@/data/acik-suallar.json";
import rawSkills from "@/data/pese-bacariqlari.json";
import type {
  OpenQuestion,
  OpenQuestionsFile,
  Question,
  QuestionsFile,
  SectionInfo,
  SkillTopic,
  SkillsFile,
} from "./types";

const file = raw as unknown as QuestionsFile;
const openFile = rawOpen as unknown as OpenQuestionsFile;
const skillsFile = rawSkills as unknown as SkillsFile;

export const openQuestions: OpenQuestion[] = [...openFile.suallar].sort(
  (a, b) => a.nomre - b.nomre,
);
export const totalOpenQuestions = openQuestions.length;

export const skillsMeta = {
  basliq: skillsFile.basliq,
  altbasliq: skillsFile.altbasliq,
  qeyd: skillsFile.qeyd,
};
export const skillTopics: SkillTopic[] = skillsFile.movzular;
export const totalSkillTopics = skillTopics.length;
export function getSkillTopic(slug: string): SkillTopic | undefined {
  return skillTopics.find((t) => t.slug === slug);
}

export const questions: Question[] = [...file.suallar].sort((a, b) => a.id - b.id);

export const questionById = new Map<number, Question>(questions.map((q) => [q.id, q]));

const SECTION_META: Record<string, { shortName: string; accent: string }> = {
  "Bölmə 1": { shortName: "B1", accent: "#0f766e" },
  "Bölmə 2": { shortName: "B2", accent: "#1d4ed8" },
  "Bölmə 3": { shortName: "B3", accent: "#7c3aed" },
  "Bölmə 4": { shortName: "B4", accent: "#0e7490" },
  "Bölmə 5": { shortName: "B5", accent: "#b45309" },
  "Bölmə 6": { shortName: "B6", accent: "#be123c" },
  "Bölmə 7": { shortName: "B7", accent: "#15803d" },
};

function pageFromMenbe(menbe: string): number | null {
  const m = menbe.match(/(\d+)/);
  return m ? parseInt(m[1], 10) : null;
}

export const sections: SectionInfo[] = file.bolmeler.map((name) => {
  const items = questions.filter((q) => q.bolme === name);
  const first = items[0];
  const last = items[items.length - 1];
  const meta = SECTION_META[name] ?? { shortName: name.slice(-1), accent: "#334155" };
  return {
    name,
    shortName: meta.shortName,
    accent: meta.accent,
    firstId: first?.id ?? 0,
    lastId: last?.id ?? 0,
    count: items.length,
    firstPage: first ? pageFromMenbe(first.menbe) : null,
  };
});

export const totalQuestions = questions.length;

export const keyMismatchIds: number[] = file.acar_uygunsuzluqlari ?? [];

export const answeredKeyCount = questions.filter((q) => q.acar_ile_uygun).length;

export function getSection(name: string): SectionInfo | undefined {
  return sections.find((s) => s.name === name);
}

export function getSectionQuestions(name: string): Question[] {
  return questions.filter((q) => q.bolme === name);
}

export function getQuestionsByIds(ids: number[]): Question[] {
  return ids.map((id) => questionById.get(id)).filter((q): q is Question => Boolean(q));
}

export function splitList(sualMetni?: string): string[] {
  if (!sualMetni) return [];
  return sualMetni
    .split(/;\s*/)
    .map((s) => s.replace(/^\d+\.\s*/, "").trim())
    .filter(Boolean);
}

export function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
