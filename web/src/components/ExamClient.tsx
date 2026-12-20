"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  OPTION_KEYS,
  type ExamMode,
  type ExamSession,
  type HistoryItem,
  type OptionKey,
  type Question,
} from "@/lib/types";
import {
  questionById,
  questions,
  sections,
  shuffle,
  splitList,
} from "@/lib/data";

const SESSION_KEY = "imtahan_session_v1";
const HISTORY_KEY = "imtahan_history_v1";
const REAL_TEST_COUNT = 60;
const REAL_OPEN_COUNT = 5;

function modeTitle(mode: ExamMode): string {
  return mode === "real" ? "Real imtahan" : mode === "exam" ? "İmtahan rejimi" : "Öyrənmə rejimi";
}

type CountChoice = 10 | 20 | 50 | "all" | "custom";
type ReviewFilter = "wrong" | "all" | "correct";

function formatTime(totalSeconds: number): string {
  const s = Math.max(0, Math.floor(totalSeconds));
  const m = Math.floor(s / 60);
  const sec = s % 60;
  return `${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
}

function formatDate(ts: number): string {
  try {
    return new Intl.DateTimeFormat("az-AZ", {
      day: "2-digit",
      month: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(ts));
  } catch {
    return new Date(ts).toLocaleString();
  }
}

function QuestionStem({ q }: { q: Question }) {
  const list = splitList(q.sual_metni);
  return (
    <>
      <h2 className="q-title">{q.sual}</h2>
      {list.length > 0 ? (
        <ol className="q-list">
          {list.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ol>
      ) : null}
    </>
  );
}

export default function ExamClient() {
  const [ready, setReady] = useState(false);
  const [session, setSession] = useState<ExamSession | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [now, setNow] = useState(0);
  const [pdfLoading, setPdfLoading] = useState(false);

  // setup state
  const [selected, setSelected] = useState<string[]>(() => sections.map((s) => s.name));
  const [countChoice, setCountChoice] = useState<CountChoice>(20);
  const [customCount, setCustomCount] = useState("30");
  const [shuffleOn, setShuffleOn] = useState(true);
  const [mode, setMode] = useState<ExamMode>("practice");
  const [useRange, setUseRange] = useState(false);
  const [rangeFrom, setRangeFrom] = useState("1");
  const [rangeTo, setRangeTo] = useState(String(questions[questions.length - 1]?.id ?? 1001));

  // result review filter
  const [reviewFilter, setReviewFilter] = useState<ReviewFilter>("wrong");

  useEffect(() => {
    try {
      const rawHistory = localStorage.getItem(HISTORY_KEY);
      if (rawHistory) {
        const parsed = JSON.parse(rawHistory) as HistoryItem[];
        if (Array.isArray(parsed)) setHistory(parsed);
      }
    } catch {
      // ignore broken storage
    }

    let restored: ExamSession | null = null;
    try {
      const rawSession = localStorage.getItem(SESSION_KEY);
      if (rawSession) {
        const parsed = JSON.parse(rawSession) as ExamSession;
        if (
          parsed &&
          Array.isArray(parsed.questionIds) &&
          parsed.questionIds.length > 0 &&
          parsed.questionIds.every((id) => questionById.has(id))
        ) {
          restored = parsed;
          setSession(parsed);
        } else {
          localStorage.removeItem(SESSION_KEY);
        }
      }
    } catch {
      // ignore broken storage
    }

    if (!restored) {
      try {
        const params = new URLSearchParams(window.location.search);
        if (params.get("rejim") === "real") {
          setMode("real");
        }
        const bolme = params.get("bolme");
        if (bolme && bolme !== "all" && sections.some((s) => s.name === bolme)) {
          setSelected([bolme]);
          setCountChoice("all");
        }
      } catch {
        // ignore
      }
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      if (session) localStorage.setItem(SESSION_KEY, JSON.stringify(session));
      else localStorage.removeItem(SESSION_KEY);
    } catch {
      // ignore storage quota errors
    }
  }, [session, ready]);

  const inQuiz = Boolean(session && !session.finishedAt);
  useEffect(() => {
    if (!inQuiz) return;
    const t = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(t);
  }, [inQuiz]);

  const minId = questions[0]?.id ?? 1;
  const maxId = questions[questions.length - 1]?.id ?? 1001;

  const parsedFrom = parseInt(rangeFrom, 10);
  const parsedTo = parseInt(rangeTo, 10);
  const rangeFromNum = Number.isFinite(parsedFrom) ? parsedFrom : minId;
  const rangeToNum = Number.isFinite(parsedTo) ? parsedTo : maxId;
  const rangeFilled = Number.isFinite(parsedFrom) && Number.isFinite(parsedTo);
  const rangeValid =
    !useRange ||
    (rangeFilled &&
      rangeFromNum >= minId &&
      rangeToNum <= maxId &&
      rangeFromNum <= rangeToNum);
  const rangeError = !useRange
    ? ""
    : !rangeFilled
      ? `Hər iki sahəyə nömrə daxil edin (${minId}–${maxId}).`
      : rangeFromNum < minId || rangeToNum > maxId
        ? `Ədədlər ${minId}–${maxId} aralığında olmalıdır.`
        : rangeFromNum > rangeToNum
          ? "Başlanğıc rəqəm sondan kiçik və ya bərabər olmalıdır."
          : "";

  const pool = useMemo(
    () =>
      questions.filter(
        (q) =>
          selected.includes(q.bolme) &&
          (!useRange || (q.id >= rangeFromNum && q.id <= rangeToNum)),
      ),
    [selected, useRange, rangeFromNum, rangeToNum],
  );
  const availableCount = pool.length;

  const parsedCustom = parseInt(customCount, 10);
  const customFilled = Number.isFinite(parsedCustom);
  const customValid =
    customFilled && parsedCustom >= 1 && parsedCustom <= availableCount;
  const customError =
    countChoice !== "custom"
      ? ""
      : !customFilled
        ? "Sual sayını daxil edin."
        : parsedCustom < 1
          ? "Ən azı 1 sual seçilməlidir."
          : parsedCustom > availableCount
            ? `Maksimum ${availableCount} sual seçilə bilər.`
            : "";

  const plannedCount =
    countChoice === "all"
      ? availableCount
      : countChoice === "custom"
        ? customValid
          ? parsedCustom
          : 0
        : Math.min(countChoice, availableCount);

  const toggleSection = (name: string) => {
    setSelected((prev) =>
      prev.includes(name) ? prev.filter((s) => s !== name) : [...prev, name],
    );
  };

  const startExam = () => {
    let picked: Question[];
    if (mode === "real") {
      // Real imtahan: bütün bankdan təsadüfi 60 test sualı (açıq suallar hələlik yoxdur)
      picked = shuffle(questions).slice(0, REAL_TEST_COUNT);
    } else {
      if (selected.length === 0 || availableCount === 0 || !rangeValid || plannedCount < 1)
        return;
      const ordered = shuffleOn ? shuffle(pool) : [...pool];
      picked = ordered.slice(0, plannedCount);
    }
    if (picked.length === 0) return;
    setSession({
      mode,
      questionIds: picked.map((q) => q.id),
      answers: {},
      current: 0,
      startedAt: Date.now(),
    });
    setReviewFilter("wrong");
  };

  const finishSession = useCallback(
    (s: ExamSession) => {
      const finishedAt = Date.now();
      const next: ExamSession = { ...s, finishedAt };
      setSession(next);
      let correct = 0;
      let wrong = 0;
      let blank = 0;
      for (const id of s.questionIds) {
        const q = questionById.get(id);
        const a = s.answers[id];
        if (!q) continue;
        if (!a) blank++;
        else if (a === q.cavab) correct++;
        else wrong++;
      }
      const total = s.questionIds.length;
      const item: HistoryItem = {
        id: `${finishedAt}`,
        date: finishedAt,
        mode: s.mode,
        sections: [...new Set(s.questionIds.map((id) => questionById.get(id)?.bolme ?? ""))].filter(Boolean),
        total,
        correct,
        wrong,
        blank,
        percent: total ? Math.round((correct / total) * 100) : 0,
        seconds: Math.round((finishedAt - s.startedAt) / 1000),
      };
      setHistory((prev) => {
        const updated = [item, ...prev].slice(0, 10);
        try {
          localStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
        } catch {
          // ignore
        }
        return updated;
      });
    },
    [],
  );

  const resetToSetup = () => {
    setSession(null);
    setReviewFilter("wrong");
  };

  const handleDownloadResultPdf = async () => {
    if (!session || !session.finishedAt || pdfLoading) return;
    setPdfLoading(true);
    try {
      // brauzerə "PDF hazırlanır..." vəziyyətini göstərmək üçün kiçik fasilə
      await new Promise((resolve) => setTimeout(resolve, 40));
      const mod = await import("@/lib/pdf-export");
      const qs = session.questionIds
        .map((id) => questionById.get(id))
        .filter((q): q is Question => Boolean(q));
      mod.downloadExamResultPdf({
        mode: session.mode,
        questions: qs,
        answers: session.answers,
        startedAt: session.startedAt,
        finishedAt: session.finishedAt,
      });
    } catch (err) {
      console.error(err);
      window.alert("PDF hazırlanarkən xəta baş verdi. Yenidən cəhd edin.");
    } finally {
      setPdfLoading(false);
    }
  };

  const currentQuestion = session ? questionById.get(session.questionIds[session.current]) : undefined;
  const currentAnswer: OptionKey | undefined =
    session && currentQuestion ? session.answers[currentQuestion.id] : undefined;
  const practiceRevealed = Boolean(
    session && session.mode === "practice" && currentQuestion && currentAnswer,
  );
  const canGoNext = Boolean(
    session &&
      (session.mode !== "practice" || session.answers[session.questionIds[session.current]]),
  );

  const goNext = useCallback(() => {
    if (!session) return;
    if (session.current >= session.questionIds.length - 1) {
      if (session.mode !== "practice" || session.answers[session.questionIds[session.current]]) {
        finishSession(session);
      }
      return;
    }
    setSession({ ...session, current: session.current + 1 });
  }, [session, finishSession]);

  const goPrev = () => {
    if (!session || session.current === 0) return;
    setSession({ ...session, current: session.current - 1 });
  };

  const selectAnswer = useCallback(
    (key: OptionKey) => {
      if (!session || session.finishedAt) return;
      const q = currentQuestion;
      if (!q) return;
      if (session.mode === "practice" && session.answers[q.id]) return;
      setSession({
        ...session,
        answers: { ...session.answers, [q.id]: key },
      });
    },
    [session, currentQuestion],
  );

  const finishExamManually = () => {
    if (!session || session.finishedAt) return;
    // İstənilən anda yekunlaşdırmaq mümkündür: cavabsız suallar "boş" sayılır.
    finishSession(session);
  };

  const selectRealAnswer = useCallback((qid: number, key: OptionKey) => {
    setSession((prev) =>
      prev && !prev.finishedAt
        ? { ...prev, answers: { ...prev.answers, [qid]: key } }
        : prev,
    );
  }, []);

  // keyboard shortcuts during quiz
  useEffect(() => {
    if (!inQuiz || !session || session.mode === "real") return;
    const handler = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)) return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const k = e.key.toUpperCase();
      const idx = ["A", "B", "C", "D", "E"].indexOf(k);
      const numIdx = ["1", "2", "3", "4", "5"].indexOf(k);
      if (idx >= 0) {
        e.preventDefault();
        selectAnswer(OPTION_KEYS[idx]);
      } else if (numIdx >= 0) {
        e.preventDefault();
        selectAnswer(OPTION_KEYS[numIdx]);
      } else if (e.key === "ArrowRight" || e.key === "Enter") {
        if (canGoNext) {
          e.preventDefault();
          goNext();
        }
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        goPrev();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [inQuiz, session, selectAnswer, canGoNext, goNext]);

  if (!ready) {
    return (
      <div className="container page">
        <div className="loading-wrap">Yüklənir…</div>
      </div>
    );
  }

  /* ---------------- SETUP ---------------- */
  if (!session) {
    return (
      <div className="container page">
        <div className="page-head">
          <div>
            <div className="kicker">Sınaq imtahanı</div>
            <h1>İmtahan qur</h1>
            <p>
              Bölmələri, sual sayını və rejimi seç. Öyrənmə rejimində hər cavabdan
              dərhal sonra izah görünür; imtahan rejimində nəticə sonda göstərilir.
            </p>
          </div>
        </div>

        <div className="setup-grid">
          <section className="card setup-card setup-sections">
            {mode === "real" ? (
              <>
                <h2>Real imtahan qaydaları</h2>
                <p className="hint">
                  Real imtahan rejimi hazır test parametrləri ilə işləyir.
                </p>
                <div className="real-rules">
                  <div className="real-rule">
                    <span className="real-rule-num">{REAL_TEST_COUNT}</span>
                    <div>
                      <strong>Qarışıq test sualı</strong>
                      <small>
                        Bütün {sections.length} bölmədən təsadüfi seçilir, cavablar sonda
                        yoxlanılır.
                      </small>
                    </div>
                  </div>
                  <div className="real-rule is-pending">
                    <span className="real-rule-num">{REAL_OPEN_COUNT}</span>
                    <div>
                      <strong>
                        Açıq sual <span className="badge badge-warn">tezliklə</span>
                      </strong>
                      <small>
                        Açıq suallar əlavə olunana qədər rejim yalnız {REAL_TEST_COUNT}{" "}
                        test sualı ilə keçirilir.
                      </small>
                    </div>
                  </div>
                  <div className="real-rule">
                    <span className="real-rule-num">∞</span>
                    <div>
                      <strong>İstənilən an yekunlaşdırma</strong>
                      <small>
                        Cavabsız suallar “boş” sayılır, nəticə və izahlar dərhal
                        göstərilir.
                      </small>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <>
                <h2>Bölmələri seç</h2>
                <p className="hint">Ən azı bir bölmə seçilməlidir.</p>
                <div className="check-list">
                  {sections.map((s) => {
                    const on = selected.includes(s.name);
                    return (
                      <button
                        key={s.name}
                        type="button"
                        className={`check-item${on ? " is-on" : ""}`}
                        onClick={() => toggleSection(s.name)}
                        aria-pressed={on}
                      >
                        <span className="check-box" aria-hidden="true">
                          ✓
                        </span>
                        <span className="check-item-body">
                          <strong>{s.name}</strong>
                          <small>
                            № {s.firstId}–{s.lastId} · {s.count} sual
                          </small>
                        </span>
                      </button>
                    );
                  })}
                </div>
                <div className="browse-actions">
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => setSelected(sections.map((s) => s.name))}
                  >
                    Hamısını seç
                  </button>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => setSelected([])}
                  >
                    Seçimi təmizlə
                  </button>
                </div>
              </>
            )}
          </section>

          <div className="setup-side">
            <section className="card setup-card setup-config">
              <h2>{mode === "real" ? "Real imtahan" : "Rejim və sual sayı"}</h2>
              <p className="hint">
                {mode === "real"
                  ? "Real imtahan rejimi hazır parametrlərlə işləyir."
                  : "Rejimi və sual sayını tənzimlə."}
              </p>

              <span className="field-label">Rejim</span>
              <div className="segmented segmented--3" role="group" aria-label="Rejim">
                <button
                  type="button"
                  className={mode === "practice" ? "is-on" : ""}
                  onClick={() => setMode("practice")}
                >
                  Öyrənmə
                </button>
                <button
                  type="button"
                  className={mode === "exam" ? "is-on" : ""}
                  onClick={() => setMode("exam")}
                >
                  İmtahan
                </button>
                <button
                  type="button"
                  className={mode === "real" ? "is-on" : ""}
                  onClick={() => setMode("real")}
                >
                  Real imtahan
                </button>
              </div>
              <p className="hint" style={{ marginBottom: 0 }}>
                {mode === "practice"
                  ? "Hər cavabdan sonra düzgün cavab və izah dərhal göstərilir."
                  : mode === "real"
                    ? "60 qarışıq test sualı (5 açıq sual tezliklə). Cavablar sonda yoxlanılır."
                    : "Cavabları sərbəst dəyişmək olar; izahlar yalnız nəticədə açılır."}
              </p>

              {mode !== "real" ? (
                <>
              <span className="field-label">Sual sayı</span>
              <div className="count-row">
                {([10, 20, 50, "all", "custom"] as CountChoice[]).map((c) => (
                  <button
                    key={String(c)}
                    type="button"
                    className={`chip${countChoice === c ? " is-on" : ""}`}
                    onClick={() => setCountChoice(c)}
                  >
                    {c === "all" ? `Hamısı (${availableCount})` : c === "custom" ? "Özün seç" : c}
                  </button>
                ))}
              </div>

              {countChoice === "custom" ? (
                <div className="range-box custom-count-box">
                  <label className="range-field">
                    <span>Sual sayı (1–{availableCount})</span>
                    <input
                      type="number"
                      min={1}
                      max={availableCount}
                      value={customCount}
                      inputMode="numeric"
                      onChange={(e) => setCustomCount(e.target.value.replace(/[^\d]/g, ""))}
                      aria-label="Sual sayını özün daxil et"
                    />
                  </label>
                  <div className={`range-hint${customError ? " is-error" : ""}`}>
                    {customError ||
                      `Seçilmiş bölmələrdən ${plannedCount} sual veriləcək.`}
                  </div>
                </div>
              ) : null}

              <div className="switch-row">
                <span>Sual aralığını özün seç</span>
                <button
                  type="button"
                  className={`switch${useRange ? " is-on" : ""}`}
                  role="switch"
                  aria-checked={useRange}
                  aria-label="Sual aralığını özün seç"
                  onClick={() => setUseRange((v) => !v)}
                />
              </div>

              {useRange ? (
                <div className="range-box">
                  <div className="range-row">
                    <label className="range-field">
                      <span>Başlanğıc №</span>
                      <input
                        type="number"
                        min={minId}
                        max={maxId}
                        value={rangeFrom}
                        inputMode="numeric"
                        onChange={(e) => setRangeFrom(e.target.value.replace(/[^\d]/g, ""))}
                        aria-label="Sual aralığının başlanğıc nömrəsi"
                      />
                    </label>
                    <span className="range-sep" aria-hidden="true">
                      —
                    </span>
                    <label className="range-field">
                      <span>Son №</span>
                      <input
                        type="number"
                        min={minId}
                        max={maxId}
                        value={rangeTo}
                        inputMode="numeric"
                        onChange={(e) => setRangeTo(e.target.value.replace(/[^\d]/g, ""))}
                        aria-label="Sual aralığının son nömrəsi"
                      />
                    </label>
                  </div>
                  <div className={`range-hint${rangeError ? " is-error" : ""}`}>
                    {rangeError ||
                      `Bankda ${minId}–${maxId} arası sual var. Seçilmiş aralıqda ${availableCount} sual tapıldı.`}
                  </div>
                </div>
              ) : null}

              <div className="switch-row">
                <span>Sualları qarışdır</span>
                <button
                  type="button"
                  className={`switch${shuffleOn ? " is-on" : ""}`}
                  role="switch"
                  aria-checked={shuffleOn}
                  aria-label="Sualları qarışdır"
                  onClick={() => setShuffleOn((v) => !v)}
                />
              </div>

                </>
              ) : null}

              {mode === "real" ? (
                <div className="setup-summary">
                  Real imtahan: <b>{REAL_TEST_COUNT}</b> qarışıq test sualı ·{" "}
                  <b>{sections.length}</b> bölmə · açıq suallar:{" "}
                  <b>{REAL_OPEN_COUNT} (tezliklə)</b>
                </div>
              ) : (
                <div className="setup-summary">
                  {useRange ? (
                    <>
                      Aralıq: <b>№ {rangeFromNum}–{rangeToNum}</b> ·{" "}
                    </>
                  ) : null}
                  Seçilib: <b>{selected.length}</b> bölmə · mövcud <b>{availableCount}</b>{" "}
                  sual · veriləcək <b>{plannedCount}</b> sual
                </div>
              )}

              <button
                type="button"
                className="btn btn-primary"
                style={{ width: "100%", marginTop: 16 }}
                disabled={
                  mode === "real"
                    ? false
                    : selected.length === 0 ||
                      availableCount === 0 ||
                      !rangeValid ||
                      plannedCount < 1 ||
                      (countChoice === "custom" && !customValid)
                }
                onClick={startExam}
              >
                {mode === "practice"
                  ? "Öyrənməyə başla →"
                  : mode === "real"
                    ? "Real imtahana başla →"
                    : "İmtahana başla →"}
              </button>
            </section>

            {history.length > 0 ? (
              <section className="card setup-card setup-history">
                <h2>Son nəticələr</h2>
                <p className="hint">Bu cihazda saxlanılan son cəhdlər.</p>
                <div className="history-list">
                  {history.slice(0, 5).map((h) => (
                    <div key={h.id} className="history-item">
                      <div>
                        <b>{h.percent}%</b>{" "}
                        <span className="muted">
                          · {h.correct}/{h.total} · {formatTime(h.seconds)}
                        </span>
                        <div className="muted" style={{ fontSize: 11.5 }}>
                          {formatDate(h.date)} · {h.sections.join(", ")}
                        </div>
                      </div>
                      <span className={`badge ${h.mode !== "practice" ? "badge-brand" : ""}`}>
                        {h.mode === "practice" ? "Öyrənmə" : h.mode === "real" ? "Real imtahan" : "İmtahan"}
                      </span>
                    </div>
                  ))}
                </div>
              </section>
            ) : null}
          </div>
        </div>
      </div>
    );
  }

  /* ---------------- RESULT ---------------- */
  if (session.finishedAt) {
    const total = session.questionIds.length;
    let correct = 0;
    let wrong = 0;
    let blank = 0;
    for (const id of session.questionIds) {
      const q = questionById.get(id);
      const a = session.answers[id];
      if (!q) continue;
      if (!a) blank++;
      else if (a === q.cavab) correct++;
      else wrong++;
    }
    const percent = total ? Math.round((correct / total) * 100) : 0;
    const seconds = Math.round((session.finishedAt - session.startedAt) / 1000);
    const ringColor = percent >= 70 ? "#0f766e" : percent >= 50 ? "#b45309" : "#b91c1c";
    const title =
      percent >= 85
        ? "Əla nəticə!"
        : percent >= 70
          ? "Yaxşı nəticə!"
          : percent >= 50
            ? "Kafi nəticə"
            : "Daha çox məşq lazımdır";

    const reviewIds = session.questionIds.filter((id) => {
      const q = questionById.get(id);
      if (!q) return false;
      const a = session.answers[id];
      if (reviewFilter === "all") return true;
      if (reviewFilter === "correct") return a === q.cavab;
      return a !== q.cavab; // wrong + blank
    });

    return (
      <div className="container page">
        <div className="card result-hero">
          <div
            className="score-ring"
            style={{
              ["--p" as string]: percent,
              ["--ring-color" as string]: ringColor,
            }}
          >
            <div className="score-ring-inner">
              <div>
                <strong>{percent}%</strong>
                <span>nəticə</span>
              </div>
            </div>
          </div>
          <div style={{ minWidth: 0 }}>
            <div className="q-meta">
              <span className="badge badge-brand">{modeTitle(session.mode)}</span>
              <span className="badge">Vaxt: {formatTime(seconds)}</span>
            </div>
            <h1 className="result-title">{title}</h1>
            <p className="result-sub">
              {total} sualdan <b>{correct}</b> düzgün cavab verdiniz.
            </p>
            <div className="result-stats">
              <div className="mini-stat">
                <strong style={{ color: "var(--good)" }}>{correct}</strong>
                <span>Düzgün</span>
              </div>
              <div className="mini-stat">
                <strong style={{ color: "var(--bad)" }}>{wrong}</strong>
                <span>Səhv</span>
              </div>
              <div className="mini-stat">
                <strong>{blank}</strong>
                <span>Boş</span>
              </div>
              <div className="mini-stat">
                <strong>{total}</strong>
                <span>Ümumi sual</span>
              </div>
            </div>
            <div className="browse-actions">
              <button
                type="button"
                className="btn btn-primary"
                onClick={handleDownloadResultPdf}
                disabled={pdfLoading}
              >
                {pdfLoading ? "PDF hazırlanır..." : "Nəticəni PDF kimi yüklə"}
              </button>
              <button type="button" className="btn btn-outline" onClick={resetToSetup}>
                Yeni imtahan qur
              </button>
              <Link href="/" className="btn btn-outline">
                Ana səhifəyə qayıt
              </Link>
            </div>
          </div>
        </div>

        <div className="review-head">
          <h2>Sualların təhlili</h2>
          <div className="tabs" role="tablist" aria-label="Sual filtri">
            <button
              type="button"
              className={reviewFilter === "wrong" ? "is-on" : ""}
              onClick={() => setReviewFilter("wrong")}
            >
              Səhv və boş ({wrong + blank})
            </button>
            <button
              type="button"
              className={reviewFilter === "all" ? "is-on" : ""}
              onClick={() => setReviewFilter("all")}
            >
              Hamısı ({total})
            </button>
            <button
              type="button"
              className={reviewFilter === "correct" ? "is-on" : ""}
              onClick={() => setReviewFilter("correct")}
            >
              Doğru ({correct})
            </button>
          </div>
        </div>

        {reviewIds.length === 0 ? (
          <div className="card empty">
            <strong>Bu kateqoriyada sual yoxdur 🎉</strong>
            {reviewFilter === "wrong"
              ? "Bütün sualları düzgün cavablandırmısınız."
              : "Fil tri dəyişib başqa kateqoriyaya baxa bilərsiniz."}
          </div>
        ) : (
          <div className="review-list">
            {reviewIds.map((id, idx) => {
              const q = questionById.get(id);
              if (!q) return null;
              const a = session.answers[id];
              const isCorrect = a === q.cavab;
              const isBlank = !a;
              return (
                <article key={id} className="card review-card">
                  <div className="q-meta">
                    <span className="review-num">#{idx + 1}</span>
                    <span className="badge">
                      Sual № {q.id}
                    </span>
                    <span className="badge">{q.bolme}</span>
                    {isBlank ? (
                      <span className="badge badge-warn">Boş</span>
                    ) : isCorrect ? (
                      <span className="badge badge-good">Doğru</span>
                    ) : (
                      <span className="badge badge-bad">Səhv</span>
                    )}
                  </div>
                  <QuestionStem q={q} />
                  <div className="options">
                    {q.variantlar &&
                      OPTION_KEYS.map((k) => {
                        const isRight = k === q.cavab;
                        const isPicked = k === a;
                        const cls = isRight
                          ? "option is-correct"
                          : isPicked
                            ? "option is-wrong"
                            : "option is-dim";
                        return (
                          <div key={k} className={cls} aria-disabled="true">
                            <span className="option-key">{k}</span>
                            <span className="option-text">{q.variantlar[k]}</span>
                            <span className="option-mark">
                              {isRight ? "Düzgün cavab" : isPicked ? "Sizin cavab" : ""}
                            </span>
                          </div>
                        );
                      })}
                  </div>
                  <div
                    className={`explain ${isCorrect ? "is-correct" : "is-wrong"}`}
                  >
                    <div className="explain-head">
                      {isCorrect
                        ? "✓ Düzgün cavab"
                        : isBlank
                          ? `Cavab verilməyib — düzgün cavab: ${q.cavab}`
                          : `Sizin cavabınız ${a} — düzgün cavab: ${q.cavab}`}
                    </div>
                    <p>
                      {q.izah && q.izah.trim()
                        ? q.izah
                        : "Bu sual üçün kitabda izah verilməyib."}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  /* ---------------- REAL EXAM (bütün suallar alt-alta) ---------------- */
  if (session.mode === "real") {
    const total = session.questionIds.length;
    const answeredCount = session.questionIds.filter((id) => session.answers[id]).length;
    const elapsed = Math.max(0, Math.round((now - session.startedAt) / 1000));

    return (
      <div className="container page real-page">
        <div className="quiz-top real-top">
          <div className="quiz-top-left">
            <span className="badge badge-brand">Real imtahan</span>
            <span className="badge">
              Cavablandırılıb: {answeredCount} / {total}
            </span>
            <span className="badge">Vaxt: {formatTime(elapsed)}</span>
          </div>
          <div className="quiz-top-left">
            <button type="button" className="btn btn-ghost btn-sm" onClick={resetToSetup}>
              Çıxış
            </button>
            <button type="button" className="btn btn-dark btn-sm" onClick={finishExamManually}>
              İmtahanı yekunlaşdır
            </button>
          </div>
        </div>

        <div className="quiz-progress" aria-hidden="true">
          <i style={{ width: `${total ? (answeredCount / total) * 100 : 0}%` }} />
        </div>

        <div className="real-intro">
          <p className="muted">
            Bütün suallar alt-alta verilib. Cavabları dəyişmək olar; imtahanı
            yekunlaşdırdıqdan sonra nəticə və izahlar göstəriləcək.
          </p>
          <span className="badge">Bütün bölmələr</span>
        </div>

        <div className="real-list">
          {session.questionIds.map((id, i) => {
            const q = questionById.get(id);
            if (!q) return null;
            const chosen = session.answers[id];
            return (
              <article key={id} id={`real-q-${id}`} className="card real-q-card">
                <div className="q-meta">
                  <span className="real-index">
                    {i + 1} / {total}
                  </span>
                  <span className="badge">Sual № {q.id}</span>
                  <span className="badge badge-brand">{q.bolme}</span>
                </div>
                <QuestionStem q={q} />
                <div className="options" role="group" aria-label={`Sual ${i + 1} variantları`}>
                  {OPTION_KEYS.map((k) => (
                    <button
                      key={k}
                      type="button"
                      className={`option${chosen === k ? " is-selected" : ""}`}
                      aria-pressed={chosen === k}
                      onClick={() => selectRealAnswer(id, k)}
                    >
                      <span className="option-key">{k}</span>
                      <span className="option-text">{q.variantlar[k]}</span>
                    </button>
                  ))}
                </div>
              </article>
            );
          })}
        </div>

        <div className="card real-end">
          <div>
            <strong>
              Cavablandırılıb: {answeredCount} / {total}
            </strong>
            <p className="muted">
              İstənilən an yekunlaşdıra bilərsən. Cavabsız suallar “boş” sayılacaq.
            </p>
          </div>
          <button type="button" className="btn btn-primary btn-lg" onClick={finishExamManually}>
            İmtahanı yekunlaşdır →
          </button>
        </div>
      </div>
    );
  }

  /* ---------------- QUIZ ---------------- */
  if (!currentQuestion) {
    return (
      <div className="container page">
        <div className="card empty">
          <strong>Sual tapılmadı</strong>
          <p>Seansı sıfırlayıb yenidən başlaya bilərsiniz.</p>
          <button type="button" className="btn btn-primary" onClick={resetToSetup}>
            Yeni imtahan qur
          </button>
        </div>
      </div>
    );
  }

  const q = currentQuestion;
  const total = session.questionIds.length;
  const answeredCount = session.questionIds.filter((id) => session.answers[id]).length;
  const isLast = session.current === total - 1;
  const elapsed = Math.max(0, Math.round((now - session.startedAt) / 1000));
  const isPractice = session.mode === "practice";

  return (
    <div className="container page">
      <div className="quiz-top">
        <div className="quiz-top-left">
          <span className="badge badge-brand">
            {isPractice ? "Öyrənmə rejimi" : "İmtahan rejimi"}
          </span>
          <span className="badge">
            Sual {session.current + 1} / {total}
          </span>
          <span className="badge">Vaxt: {formatTime(elapsed)}</span>
        </div>
        <div className="quiz-top-left">
          <button type="button" className="btn btn-ghost btn-sm" onClick={resetToSetup}>
            Çıxış
          </button>
          <button type="button" className="btn btn-dark btn-sm" onClick={finishExamManually}>
            {isPractice ? "Sınağı yekunlaşdır" : "İmtahanı yekunlaşdır"}
          </button>
        </div>
      </div>

      <div className="quiz-progress" aria-hidden="true">
        <i style={{ width: `${((session.current + 1) / total) * 100}%` }} />
      </div>

      <div className="quiz-layout">
        <section className="card q-card">
          <div className="q-meta">
            <span className="badge">Sual № {q.id}</span>
            <span className="badge badge-brand">{q.bolme}</span>
          </div>
          <QuestionStem q={q} />

          <div className="options" role="group" aria-label="Variantlar">
            {OPTION_KEYS.map((k, i) => {
              const answered = Boolean(currentAnswer);
              const isRight = k === q.cavab;
              const isPicked = k === currentAnswer;
              let cls = "option";
              let mark = "";
              if (practiceRevealed) {
                if (isRight) {
                  cls += " is-correct";
                  mark = "Düzgün cavab";
                } else if (isPicked) {
                  cls += " is-wrong";
                  mark = "Sizin cavab";
                } else {
                  cls += " is-dim";
                }
              } else if (isPicked) {
                cls += " is-selected";
              }
              const disabled = practiceRevealed;
              return (
                <button
                  key={k}
                  type="button"
                  className={cls}
                  disabled={disabled}
                  onClick={() => selectAnswer(k)}
                  aria-pressed={isPicked}
                >
                  <span className="option-key">{k}</span>
                  <span className="option-text">{q.variantlar[k]}</span>
                  <span className="option-mark">
                    {mark || (!practiceRevealed && answered ? "" : "")}
                    <span style={{ display: "none" }}>{i + 1}</span>
                  </span>
                </button>
              );
            })}
          </div>

          {practiceRevealed && currentAnswer ? (
            <div
              className={`explain ${currentAnswer === q.cavab ? "is-correct" : "is-wrong"}`}
            >
              <div className="explain-head">
                {currentAnswer === q.cavab
                  ? "✓ Düzgün cavab!"
                  : `✕ Səhv cavab — düzgün cavab: ${q.cavab}`}
              </div>
              <p>
                {q.izah && q.izah.trim()
                  ? q.izah
                  : "Bu sual üçün kitabda izah verilməyib."}
              </p>
            </div>
          ) : null}

          <div className="quiz-actions">
            <button
              type="button"
              className="btn btn-outline"
              onClick={goPrev}
              disabled={session.current === 0}
            >
              ← Əvvəlki
            </button>
            <span className="muted" style={{ fontSize: 12.5 }}>
              {isPractice
                ? "Klaviatura: A–E / 1–5 — cavab, ← → — naviqasiya"
                : "Klaviatura: A–E / 1–5 — seçim, ← → — naviqasiya"}
            </span>
            <button
              type="button"
              className="btn btn-primary"
              onClick={goNext}
              disabled={!canGoNext}
            >
              {isLast
                ? isPractice
                  ? "Nəticəyə bax →"
                  : "Yekunlaşdır →"
                : "Növbəti sual →"}
            </button>
          </div>
        </section>

        <aside className="card palette-card">
          <h3>Suallar</h3>
          <div className="palette-grid">
            {session.questionIds.map((id, i) => {
              const answered = Boolean(session.answers[id]);
              const current = i === session.current;
              return (
                <button
                  key={id}
                  type="button"
                  className={`palette-btn${answered ? " is-answered" : ""}${
                    current ? " is-current" : ""
                  }`}
                  onClick={() => setSession({ ...session, current: i })}
                  aria-label={`Sual ${i + 1}${answered ? ", cavablandırılıb" : ""}`}
                >
                  {i + 1}
                </button>
              );
            })}
          </div>
          <div className="palette-legend">
            <span>
              <i className="legend-dot is-answered" /> Cavablandırılıb
            </span>
            <span>
              <i className="legend-dot is-current" /> Cari sual
            </span>
          </div>
          <div className="palette-count">
            Cavablandırılıb: <b>{answeredCount}</b> / {total}
          </div>
          <div className="palette-hint">İstədiyin an yekunlaşdıra bilərsən.</div>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            style={{ width: "100%", marginTop: 10 }}
            onClick={finishExamManually}
          >
            {isPractice ? "Sınağı yekunlaşdır" : "İmtahanı yekunlaşdır"}
          </button>
        </aside>
      </div>
    </div>
  );
}
