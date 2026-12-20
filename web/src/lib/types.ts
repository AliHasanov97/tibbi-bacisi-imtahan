export type OptionKey = "A" | "B" | "C" | "D" | "E";

export const OPTION_KEYS: OptionKey[] = ["A", "B", "C", "D", "E"];

export interface Question {
  id: number;
  bolme: string;
  sual: string;
  sual_metni?: string;
  variantlar: Record<OptionKey, string>;
  cavab: OptionKey;
  izah: string;
  menbe: string;
  acar_cavabi?: OptionKey | null;
  acar_ile_uygun?: boolean;
}

export interface QuestionsFile {
  basliq: string;
  sual_sayi: number;
  bolmeler: string[];
  acar_uygunsuzluqlari: number[];
  suallar: Question[];
}

export interface SectionInfo {
  name: string;
  shortName: string;
  firstId: number;
  lastId: number;
  count: number;
  firstPage: number | null;
  accent: string;
}

export type ExamMode = "practice" | "exam" | "real";

export interface ExamSession {
  mode: ExamMode;
  questionIds: number[];
  answers: Record<number, OptionKey>;
  current: number;
  startedAt: number;
  finishedAt?: number;
}

export interface HistoryItem {
  id: string;
  date: number;
  mode: ExamMode;
  sections: string[];
  total: number;
  correct: number;
  wrong: number;
  blank: number;
  percent: number;
  seconds: number;
}

export interface OpenQuestion {
  id: number;
  nomre: number;
  sual: string;
  cavab: string;
  menbe: string;
}

export interface OpenQuestionsFile {
  basliq: string;
  qeyd: string;
  sual_sayi: number;
  suallar: OpenQuestion[];
}

export interface SkillStep {
  nomre?: string;
  metn: string;
  elave?: string;
}

export interface SkillBlock {
  tip: "p" | "h" | "ul" | "ol" | "steps" | "table" | string;
  metn?: string;
  basliq?: string;
  maddeler?: Array<string | SkillStep>;
  cedvel?: string[][];
}

export interface SkillFigure {
  src: string;
  alt: string;
  izah?: string;
}

export interface SkillTopic {
  slug: string;
  nomre: string;
  basliq: string;
  qisa: string;
  menbe: string;
  sekiller?: SkillFigure[];
  bloklar: SkillBlock[];
}

export interface SkillsFile {
  basliq: string;
  altbasliq: string;
  qeyd: string;
  movzular: SkillTopic[];
}
