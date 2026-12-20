import { jsPDF } from "jspdf";
import {
  MONTSERRAT_REGULAR_BASE64,
  MONTSERRAT_BOLD_BASE64,
} from "./pdf-fonts";
import {
  OPTION_KEYS,
  type ExamMode,
  type OpenQuestion,
  type OptionKey,
  type Question,
} from "./types";

type RGB = [number, number, number];

const PAGE_W = 595.28;
const PAGE_H = 841.89;
const M = 42;
const CW = PAGE_W - M * 2;
const BOTTOM = PAGE_H - 56;

const C: Record<string, RGB> = {
  ink: [31, 31, 31],
  soft: [75, 75, 75],
  muted: [112, 112, 112],
  line: [226, 228, 232],
  grayBg: [247, 247, 248],
  grayBg2: [240, 241, 243],
  brand: [255, 0, 60],
  brandSoft: [255, 240, 243],
  redLine: [255, 196, 210],
  redText: [185, 24, 50],
  green: [23, 178, 106],
  greenDark: [13, 128, 76],
  greenSoft: [236, 253, 243],
  greenLine: [166, 233, 197],
  amber: [180, 83, 9],
  amberSoft: [255, 247, 230],
  amberLine: [255, 213, 145],
  dark: [27, 27, 27],
  darkSoft: [48, 48, 48],
  white: [255, 255, 255],
  lightText: [205, 205, 205],
};

function setupDoc(): jsPDF {
  const doc = new jsPDF({ unit: "pt", format: "a4", orientation: "portrait" });
  doc.addFileToVFS("Montserrat-Regular.ttf", MONTSERRAT_REGULAR_BASE64);
  doc.addFont("Montserrat-Regular.ttf", "Montserrat", "normal");
  doc.addFileToVFS("Montserrat-Bold.ttf", MONTSERRAT_BOLD_BASE64);
  doc.addFont("Montserrat-Bold.ttf", "Montserrat", "bold");
  doc.setFont("Montserrat", "normal");
  return doc;
}

function font(doc: jsPDF, size: number, bold = false, color: RGB = C.ink) {
  doc.setFont("Montserrat", bold ? "bold" : "normal");
  doc.setFontSize(size);
  doc.setTextColor(color[0], color[1], color[2]);
}

function drawCheck(doc: jsPDF, x: number, y: number, color: RGB, scale = 1) {
  doc.setDrawColor(color[0], color[1], color[2]);
  doc.setLineWidth(1.25 * scale);
  doc.setLineCap("round");
  doc.line(x, y, x + 2.6 * scale, y + 2.7 * scale);
  doc.line(x + 2.6 * scale, y + 2.7 * scale, x + 7 * scale, y - 3.8 * scale);
  doc.setLineCap("butt");
}

function fitText(doc: jsPDF, text: string, maxWidth: number): string {
  if (doc.getTextWidth(text) <= maxWidth) return text;
  let t = text;
  while (t.length > 1 && doc.getTextWidth(t + "...") > maxWidth) t = t.slice(0, -1);
  return t.trimEnd() + "...";
}

function formatDuration(totalSeconds: number): string {
  const s = Math.max(0, Math.round(totalSeconds));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  return h > 0
    ? `${h}:${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`
    : `${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
}

function formatDate(ts: number): string {
  try {
    return new Intl.DateTimeFormat("az-AZ", {
      day: "2-digit",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(ts));
  } catch {
    return new Date(ts).toLocaleString();
  }
}

function splitListItems(sualMetni?: string): string[] {
  if (!sualMetni) return [];
  return sualMetni
    .split(/;\s*/)
    .map((s) => s.replace(/^\d+\.\s*/, "").trim())
    .filter(Boolean);
}

class Builder {
  doc: jsPDF;
  y: number;
  footerLeft: string;

  constructor(footerLeft: string) {
    this.doc = setupDoc();
    this.y = M;
    this.footerLeft = footerLeft;
  }

  ensure(h: number) {
    if (this.y + h > BOTTOM) this.pageBreak();
  }

  pageBreak() {
    const doc = this.doc;
    doc.addPage();
    doc.setFillColor(C.grayBg[0], C.grayBg[1], C.grayBg[2]);
    doc.rect(0, 0, PAGE_W, 34, "F");
    doc.setDrawColor(C.line[0], C.line[1], C.line[2]);
    doc.setLineWidth(0.5);
    doc.line(M, 34, PAGE_W - M, 34);
    font(doc, 7, false, C.muted);
    doc.text(this.footerLeft, M, 21);
    this.y = 50;
  }

  finish(fileName: string) {
    const doc = this.doc;
    const pages = doc.getNumberOfPages();
    for (let i = 1; i <= pages; i++) {
      doc.setPage(i);
      doc.setDrawColor(C.line[0], C.line[1], C.line[2]);
      doc.setLineWidth(0.5);
      doc.line(M, PAGE_H - 38, PAGE_W - M, PAGE_H - 38);
      font(doc, 7, false, C.muted);
      doc.text(this.footerLeft, M, PAGE_H - 24);
      doc.text(`${i} / ${pages}`, PAGE_W - M, PAGE_H - 24, { align: "right" });
    }
    doc.save(fileName);
  }
}

function drawBrand(doc: jsPDF) {
  doc.setFillColor(C.brand[0], C.brand[1], C.brand[2]);
  doc.roundedRect(M, 26, 22, 22, 5, 5, "F");
  font(doc, 15, true, C.white);
  doc.text("+", M + 11, 41.6, { align: "center" });
  font(doc, 8.3, true, C.white);
  doc.text("TİBBİ BACISI", M + 30, 35.5);
  font(doc, 6.1, false, C.lightText);
  doc.text("İMTAHAN BANKI", M + 30, 45);
}

interface RenderOpts {
  userAnswer?: OptionKey;
  resultMode?: boolean;
}

function renderQuestion(b: Builder, q: Question, opts: RenderOpts = {}) {
  const doc = b.doc;
  const { userAnswer, resultMode } = opts;

  // ---- pre-measure stem + list ----
  font(doc, 10.4, true, C.ink);
  const qLines: string[] = doc.splitTextToSize(q.sual, CW - 2);
  const qLH = 14.2;

  const listItems = splitListItems(q.sual_metni);
  let listLines: string[] = [];
  if (listItems.length > 0) {
    font(doc, 8.7, false, C.soft);
    for (let i = 0; i < listItems.length; i++) {
      const lines: string[] = doc.splitTextToSize(`${i + 1}. ${listItems[i]}`, CW - 26);
      listLines = listLines.concat(lines);
    }
  }
  const listBoxH = listLines.length > 0 ? listLines.length * 12.2 + 13 : 0;

  const estimated = 16 + qLines.length * qLH + (listBoxH > 0 ? listBoxH + 6 : 0) + 42;
  b.ensure(estimated);

  // ---- meta row ----
  const metaY = b.y + 9;
  font(doc, 9.4, true, C.brand);
  const numText = `Sual ${q.id}`;
  doc.text(numText, M, metaY);
  const numW = doc.getTextWidth(numText);
  font(doc, 7, true, C.muted);
  doc.text(q.bolme.toLocaleUpperCase("az"), M + numW + 10, metaY - 0.4);

  if (resultMode) {
    const status = !userAnswer ? "blank" : userAnswer === q.cavab ? "correct" : "wrong";
    const label = status === "correct" ? "DOĞRU" : status === "wrong" ? "SƏHV" : "BOŞ";
    const fill = status === "correct" ? C.greenSoft : status === "wrong" ? C.brandSoft : C.amberSoft;
    const col = status === "correct" ? C.greenDark : status === "wrong" ? C.redText : C.amber;
    const border = status === "correct" ? C.greenLine : status === "wrong" ? C.redLine : C.amberLine;
    font(doc, 6.8, true, col);
    const bw = doc.getTextWidth(label) + 18;
    doc.setFillColor(fill[0], fill[1], fill[2]);
    doc.setDrawColor(border[0], border[1], border[2]);
    doc.setLineWidth(0.6);
    doc.roundedRect(PAGE_W - M - bw, metaY - 9.6, bw, 13.5, 3, 3, "FD");
    doc.text(label, PAGE_W - M - bw / 2, metaY - 0.7, { align: "center" });
  }
  b.y += 16;

  // ---- question stem ----
  font(doc, 10.4, true, C.ink);
  doc.text(qLines, M, b.y + 9);
  b.y += qLines.length * qLH + 4;

  // ---- list block ----
  if (listBoxH > 0) {
    b.ensure(listBoxH + 6);
    const top = b.y;
    doc.setFillColor(C.grayBg[0], C.grayBg[1], C.grayBg[2]);
    doc.setDrawColor(C.line[0], C.line[1], C.line[2]);
    doc.setLineWidth(0.5);
    doc.roundedRect(M, top, CW, listBoxH, 4, 4, "FD");
    font(doc, 8.7, false, C.soft);
    doc.text(listLines, M + 10, top + 13.5);
    b.y = top + listBoxH + 6;
  }

  // ---- options ----
  for (const k of OPTION_KEYS) {
    const text = q.variantlar[k];
    const isCorrect = k === q.cavab;
    const isUserWrong = Boolean(resultMode && userAnswer === k && !isCorrect);
    const isUserCorrect = Boolean(resultMode && userAnswer === k && isCorrect);
    const highlight = isCorrect || isUserWrong;

    let label = "";
    if (isCorrect) label = resultMode && isUserCorrect ? "DÜZGÜN CAVAB" : "DÜZGÜN CAVAB";
    else if (isUserWrong) label = "SİZİN CAVABINIZ";

    font(doc, 6.7, true);
    const labelW = label ? doc.getTextWidth(label) : 0;
    const reserve = highlight ? labelW + 24 : 0;

    font(doc, 9.1, false);
    const oLines: string[] = doc.splitTextToSize(text, CW - 36 - 10 - reserve);
    const boxH = Math.max(23, oLines.length * 12.8 + 10.5);
    b.ensure(boxH + 4);

    const x = M;
    const top = b.y;

    if (highlight) {
      const fill = isCorrect ? C.greenSoft : C.brandSoft;
      const border = isCorrect ? C.greenLine : C.redLine;
      doc.setFillColor(fill[0], fill[1], fill[2]);
      doc.setDrawColor(border[0], border[1], border[2]);
      doc.setLineWidth(0.7);
      doc.roundedRect(x, top, CW, boxH, 4, 4, "FD");
    }

    const keySize = 17;
    const keyY = top + (boxH - keySize) / 2 + 2;
    const keyFill = isCorrect ? C.green : isUserWrong ? C.brand : C.grayBg2;
    doc.setFillColor(keyFill[0], keyFill[1], keyFill[2]);
    doc.roundedRect(x + 7, keyY, 19, 16, 3, 3, "F");
    font(doc, 7.5, true, highlight ? C.white : C.ink);
    doc.text(k, x + 16.5, keyY + 11.3, { align: "center" });

    const textColor = isCorrect ? C.ink : isUserWrong ? C.redText : C.ink;
    font(doc, 9.1, false, textColor);
    doc.text(oLines, x + 32, top + 14.8);

    if (label) {
      const col = isCorrect ? C.greenDark : C.redText;
      font(doc, 6.7, true, col);
      doc.text(label, x + CW - 8, top + boxH / 2 + 2.4, { align: "right" });
      if (isCorrect) {
        drawCheck(doc, x + CW - 8 - labelW - 10.5, top + boxH / 2 + 0.6, col, 0.85);
      }
    }

    b.y += boxH + 3;
  }

  // ---- explanation ----
  const hasIzah = Boolean(q.izah && q.izah.trim());
  const izahText = hasIzah ? q.izah.trim() : "Bu sual üçün kitabda izah verilməyib.";
  font(doc, 8.6, false);
  const eLines: string[] = doc.splitTextToSize(izahText, CW - 26);
  const boxH = 12 + 11 + eLines.length * 12.1 + 9;
  b.ensure(boxH + 10);

  const top = b.y + 4;
  doc.setFillColor(C.grayBg[0], C.grayBg[1], C.grayBg[2]);
  doc.setDrawColor(C.line[0], C.line[1], C.line[2]);
  doc.setLineWidth(0.5);
  doc.roundedRect(M, top, CW, boxH, 4, 4, "FD");
  doc.setFillColor(C.brand[0], C.brand[1], C.brand[2]);
  doc.roundedRect(M, top, 3, boxH, 1.5, 1.5, "F");
  font(doc, 6.5, true, C.brand);
  doc.text("İZAH", M + 12, top + 14);
  font(doc, 8.6, false, hasIzah ? C.soft : C.muted);
  doc.text(eLines, M + 12, top + 26.5);
  b.y = top + boxH + 10;

  // ---- divider ----
  if (b.y + 26 < BOTTOM) {
    doc.setDrawColor(C.line[0], C.line[1], C.line[2]);
    doc.setLineWidth(0.5);
    doc.line(M, b.y, PAGE_W - M, b.y);
    b.y += 14;
  } else {
    b.pageBreak();
  }
}

function drawFooter(doc: jsPDF, left: string) {
  const pages = doc.getNumberOfPages();
  for (let i = 1; i <= pages; i++) {
    doc.setPage(i);
    doc.setDrawColor(C.line[0], C.line[1], C.line[2]);
    doc.setLineWidth(0.5);
    doc.line(M, PAGE_H - 38, PAGE_W - M, PAGE_H - 38);
    font(doc, 7, false, C.muted);
    doc.text(left, M, PAGE_H - 24);
    doc.text(`${i} / ${pages}`, PAGE_W - M, PAGE_H - 24, { align: "right" });
  }
}

/* ============================================================
 * EXAM RESULT PDF
 * ============================================================ */

export interface ExamPdfInput {
  mode: ExamMode;
  questions: Question[];
  answers: Record<number, OptionKey>;
  startedAt: number;
  finishedAt: number;
}

export function createExamResultPdf(input: ExamPdfInput): jsPDF {
  const { mode, questions: qs, answers, startedAt, finishedAt } = input;
  const total = qs.length;
  let correct = 0;
  let wrong = 0;
  let blank = 0;
  for (const q of qs) {
    const a = answers[q.id];
    if (!a) blank++;
    else if (a === q.cavab) correct++;
    else wrong++;
  }
  const percent = total ? Math.round((correct / total) * 100) : 0;
  const seconds = Math.max(0, Math.round((finishedAt - startedAt) / 1000));
  const dateText = formatDate(finishedAt);

  const b = new Builder(`Tibbi Bacısı İmtahan Bankı · Nəticə hesabatı · ${dateText}`);
  const doc = b.doc;
  doc.setProperties({ title: "İmtahan nəticəsi — Tibbi Bacısı İmtahan Bankı" });

  // ---- dark header band ----
  const bandH = 154;
  doc.setFillColor(C.dark[0], C.dark[1], C.dark[2]);
  doc.rect(0, 0, PAGE_W, bandH, "F");
  doc.setFillColor(C.brand[0], C.brand[1], C.brand[2]);
  doc.rect(0, 0, 6, bandH, "F");
  // decorative circles
  doc.setFillColor(48, 30, 34);
  doc.circle(PAGE_W - 36, 26, 86, "F");
  doc.setFillColor(64, 30, 38);
  doc.circle(PAGE_W - 36, 26, 58, "F");

  drawBrand(doc);

  // badge
  const badgeText = "İMTAHAN NƏTİCƏSİ";
  font(doc, 7, true, C.white);
  const badgeW = doc.getTextWidth(badgeText) + 20;
  doc.setFillColor(C.brand[0], C.brand[1], C.brand[2]);
  doc.roundedRect(M, 64, badgeW, 17, 4, 4, "F");
  doc.text(badgeText, M + badgeW / 2, 75.6, { align: "center" });

  font(doc, 23, true, C.white);
  doc.text("Nəticə hesabatı", M, 105);
  font(doc, 8.4, false, C.lightText);
  doc.text("Tibbi bacısı ixtisası üzrə nümunəvi test bankı", M, 120);

  // percent (right)
  const ringColor = percent >= 70 ? [74, 222, 128] : percent >= 50 ? [251, 191, 36] : [255, 120, 145];
  font(doc, 30, true, ringColor as RGB);
  doc.text(`${percent}%`, PAGE_W - M, 103, { align: "right" });
  font(doc, 6.8, true, C.lightText);
  doc.text("ÜMUMİ NƏTİCƏ", PAGE_W - M, 116, { align: "right" });

  // meta row
  const modeText =
    mode === "real" ? "Real imtahan rejimi" : mode === "exam" ? "İmtahan rejimi" : "Öyrənmə rejimi";
  const metaText = fitText(
    doc,
    `${dateText}  ·  ${modeText}  ·  ${total} sual  ·  Vaxt ${formatDuration(seconds)}`,
    CW - 4,
  );
  font(doc, 8, false, C.lightText);
  doc.text(metaText, M, 140);

  b.y = bandH + 18;

  // ---- stat cards ----
  const stats: Array<{ label: string; value: string; color: RGB }> = [
    { label: "Düzgün cavab", value: String(correct), color: C.greenDark },
    { label: "Səhv cavab", value: String(wrong), color: C.redText },
    { label: "Boş buraxılan", value: String(blank), color: C.amber },
    { label: "Ümumi sual", value: String(total), color: C.ink },
  ];
  const gap = 8;
  const cardW = (CW - gap * 3) / 4;
  const cardH = 56;
  stats.forEach((s, i) => {
    const x = M + i * (cardW + gap);
    doc.setFillColor(C.grayBg[0], C.grayBg[1], C.grayBg[2]);
    doc.setDrawColor(C.line[0], C.line[1], C.line[2]);
    doc.setLineWidth(0.6);
    doc.roundedRect(x, b.y, cardW, cardH, 5, 5, "FD");
    font(doc, 20, true, s.color);
    doc.text(s.value, x + 12, b.y + 27);
    font(doc, 7.2, false, C.muted);
    doc.text(s.label, x + 12, b.y + 43);
  });
  b.y += cardH + 22;

  // ---- review header ----
  font(doc, 13.5, true, C.ink);
  doc.text("Sualların təhlili", M, b.y);
  font(doc, 8, false, C.muted);
  doc.text(
    `${correct} düzgün · ${wrong} səhv · ${blank} boş`,
    PAGE_W - M,
    b.y,
    { align: "right" },
  );
  b.y += 20;

  // ---- questions ----
  for (const q of qs) {
    renderQuestion(b, q, { userAnswer: answers[q.id], resultMode: true });
  }

  drawFooter(
    doc,
    `Tibbi Bacısı İmtahan Bankı · Nəticə hesabatı · ${dateText}`,
  );
  return doc;
}

export function downloadExamResultPdf(input: ExamPdfInput): void {
  const doc = createExamResultPdf(input);
  const d = new Date(input.finishedAt);
  const stamp = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
    d.getDate(),
  ).padStart(2, "0")}_${String(d.getHours()).padStart(2, "0")}${String(
    d.getMinutes(),
  ).padStart(2, "0")}`;
  doc.save(`imtahan-neticesi_${stamp}.pdf`);
}

/* ============================================================
 * QUESTION BANK PDF
 * ============================================================ */

export interface BankPdfMeta {
  /** Başlıq altındakı izah, məs. "Bölmə 3 · 257 sual" */
  scopeLabel: string;
  /** Fayl adı (şəkilçisiz) */
  fileName: string;
}

export function createQuestionBankPdf(
  qs: Question[],
  meta: BankPdfMeta,
): jsPDF {
  const total = qs.length;
  const now = Date.now();
  const dateText = formatDate(now);

  const b = new Builder(`Tibbi Bacısı İmtahan Bankı · Sual bankı · ${meta.scopeLabel}`);
  const doc = b.doc;
  doc.setProperties({ title: "Sual bankı — Tibbi Bacısı İmtahan Bankı" });

  // ---- dark header band ----
  const bandH = 130;
  doc.setFillColor(C.dark[0], C.dark[1], C.dark[2]);
  doc.rect(0, 0, PAGE_W, bandH, "F");
  doc.setFillColor(C.brand[0], C.brand[1], C.brand[2]);
  doc.rect(0, 0, 6, bandH, "F");
  doc.setFillColor(48, 30, 34);
  doc.circle(PAGE_W - 36, 18, 84, "F");
  doc.setFillColor(64, 30, 38);
  doc.circle(PAGE_W - 36, 18, 56, "F");

  drawBrand(doc);

  const badgeText = "SUAL BANKI";
  font(doc, 7, true, C.white);
  const badgeW = doc.getTextWidth(badgeText) + 20;
  doc.setFillColor(C.brand[0], C.brand[1], C.brand[2]);
  doc.roundedRect(M, 62, badgeW, 17, 4, 4, "F");
  doc.text(badgeText, M + badgeW / 2, 73.6, { align: "center" });

  font(doc, 22, true, C.white);
  doc.text("Sual bankı", M, 103);
  font(doc, 8.4, false, C.lightText);
  doc.text(fitText(doc, meta.scopeLabel, CW - 130), M, 118);

  // count right
  font(doc, 28, true, C.white);
  doc.text(String(total), PAGE_W - M, 100, { align: "right" });
  font(doc, 6.8, true, C.lightText);
  doc.text("SUAL", PAGE_W - M, 113, { align: "right" });

  b.y = bandH + 18;

  // ---- info strip ----
  const stripH = 30;
  doc.setFillColor(C.greenSoft[0], C.greenSoft[1], C.greenSoft[2]);
  doc.setDrawColor(C.greenLine[0], C.greenLine[1], C.greenLine[2]);
  doc.setLineWidth(0.6);
  doc.roundedRect(M, b.y, CW, stripH, 5, 5, "FD");
  drawCheck(doc, M + 12, b.y + 16, C.greenDark, 0.95);
  font(doc, 8.1, false, C.greenDark);
  doc.text(
    fitText(
      doc,
      "Düzgün cavablar yaşıl rənglə işarələnib, hər sualın izahı verilib.",
      CW - 42,
    ),
    M + 28,
    b.y + 18.5,
  );
  b.y += stripH + 22;

  // ---- questions ----
  for (const q of qs) {
    renderQuestion(b, q);
  }

  drawFooter(doc, `Tibbi Bacısı İmtahan Bankı · Sual bankı · ${meta.scopeLabel}`);
  return doc;
}

export function downloadQuestionBankPdf(
  qs: Question[],
  meta: BankPdfMeta,
): void {
  const doc = createQuestionBankPdf(qs, meta);
  doc.save(`${meta.fileName}.pdf`);
}

/* ============================================================
 * OPEN QUESTIONS PDF
 * ============================================================ */

export type OpenBankPdfMeta = BankPdfMeta;

function renderOpenQuestion(b: Builder, q: OpenQuestion) {
  const doc = b.doc;
  font(doc, 10.4, true, C.ink);
  const qLines: string[] = doc.splitTextToSize(q.sual, CW - 2);
  const qLH = 14.2;

  font(doc, 9.1, false);
  const aLines: string[] = doc.splitTextToSize(q.cavab, CW - 26);
  const aBoxH = 12 + 11 + aLines.length * 12.6 + 10;
  const fullH = 18 + qLines.length * qLH + 10 + aBoxH + 14;

  if (fullH < BOTTOM - 60) {
    b.ensure(fullH);
  } else {
    b.ensure(18 + qLines.length * qLH + 10);
  }

  const metaY = b.y + 9;
  font(doc, 9.4, true, C.brand);
  doc.text(`Açıq sual ${q.nomre}`, M, metaY);
  b.y += 16;

  font(doc, 10.4, true, C.ink);
  doc.text(qLines, M, b.y + 9);
  b.y += qLines.length * qLH + 6;

  b.ensure(aBoxH + 8);
  const top = b.y;
  doc.setFillColor(C.greenSoft[0], C.greenSoft[1], C.greenSoft[2]);
  doc.setDrawColor(C.greenLine[0], C.greenLine[1], C.greenLine[2]);
  doc.setLineWidth(0.5);
  doc.roundedRect(M, top, CW, aBoxH, 4, 4, "FD");
  doc.setFillColor(C.green[0], C.green[1], C.green[2]);
  doc.roundedRect(M, top, 3, aBoxH, 1.5, 1.5, "F");
  font(doc, 6.5, true, C.greenDark);
  doc.text("CAVAB", M + 12, top + 14);
  font(doc, 9.1, false, C.soft);
  doc.text(aLines, M + 12, top + 27);
  b.y = top + aBoxH + 10;

  if (b.y + 26 < BOTTOM) {
    doc.setDrawColor(C.line[0], C.line[1], C.line[2]);
    doc.setLineWidth(0.5);
    doc.line(M, b.y, PAGE_W - M, b.y);
    b.y += 14;
  } else {
    b.pageBreak();
  }
}

export function createOpenQuestionsPdf(
  qs: OpenQuestion[],
  meta: OpenBankPdfMeta,
): jsPDF {
  const total = qs.length;
  const b = new Builder(`Tibbi Bacısı İmtahan Bankı · Açıq suallar · ${meta.scopeLabel}`);
  const doc = b.doc;
  doc.setProperties({ title: "Açıq suallar — Tibbi Bacısı İmtahan Bankı" });

  const bandH = 130;
  doc.setFillColor(C.dark[0], C.dark[1], C.dark[2]);
  doc.rect(0, 0, PAGE_W, bandH, "F");
  doc.setFillColor(C.brand[0], C.brand[1], C.brand[2]);
  doc.rect(0, 0, 6, bandH, "F");
  doc.setFillColor(48, 30, 34);
  doc.circle(PAGE_W - 36, 18, 84, "F");
  doc.setFillColor(64, 30, 38);
  doc.circle(PAGE_W - 36, 18, 56, "F");

  drawBrand(doc);

  const badgeText = "AÇIQ SUALLAR";
  font(doc, 7, true, C.white);
  const badgeW = doc.getTextWidth(badgeText) + 20;
  doc.setFillColor(C.brand[0], C.brand[1], C.brand[2]);
  doc.roundedRect(M, 62, badgeW, 17, 4, 4, "F");
  doc.text(badgeText, M + badgeW / 2, 73.6, { align: "center" });

  font(doc, 22, true, C.white);
  doc.text("Açıq suallar", M, 103);
  font(doc, 8.4, false, C.lightText);
  doc.text(fitText(doc, meta.scopeLabel, CW - 130), M, 118);

  font(doc, 28, true, C.white);
  doc.text(String(total), PAGE_W - M, 100, { align: "right" });
  font(doc, 6.8, true, C.lightText);
  doc.text("SUAL", PAGE_W - M, 113, { align: "right" });

  b.y = bandH + 18;

  const stripH = 30;
  doc.setFillColor(C.greenSoft[0], C.greenSoft[1], C.greenSoft[2]);
  doc.setDrawColor(C.greenLine[0], C.greenLine[1], C.greenLine[2]);
  doc.setLineWidth(0.6);
  doc.roundedRect(M, b.y, CW, stripH, 5, 5, "FD");
  drawCheck(doc, M + 12, b.y + 16, C.greenDark, 0.95);
  font(doc, 8.1, false, C.greenDark);
  doc.text(
    fitText(doc, "Hər açıq sualın altında nümunəvi cavabı verilib.", CW - 42),
    M + 28,
    b.y + 18.5,
  );
  b.y += stripH + 22;

  for (const q of qs) {
    renderOpenQuestion(b, q);
  }

  drawFooter(doc, `Tibbi Bacısı İmtahan Bankı · Açıq suallar · ${meta.scopeLabel}`);
  return doc;
}

export function downloadOpenQuestionsPdf(
  qs: OpenQuestion[],
  meta: OpenBankPdfMeta,
): void {
  const doc = createOpenQuestionsPdf(qs, meta);
  doc.save(`${meta.fileName}.pdf`);
}
