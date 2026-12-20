"use client";

import { useEffect, useMemo, useState } from "react";
import { OPTION_KEYS, type Question } from "@/lib/types";
import {
  openQuestions,
  questions,
  sections,
  splitList,
  totalOpenQuestions,
} from "@/lib/data";

const PAGE_SIZE = 15;
const OPEN_PAGE_SIZE = 15;

type BrowseTab = "test" | "open";

function normalize(s: string): string {
  return s.toLocaleLowerCase("az");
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

export default function BrowseClient() {
  const [tab, setTab] = useState<BrowseTab>("test");
  const [search, setSearch] = useState("");
  const [sectionFilter, setSectionFilter] = useState("all");
  const [page, setPage] = useState(1);
  const [openPage, setOpenPage] = useState(1);
  const [openIds, setOpenIds] = useState<Set<number>>(new Set());
  const [openAnswerIds, setOpenAnswerIds] = useState<Set<number>>(new Set());
  const [pdfLoading, setPdfLoading] = useState(false);

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const bolme = params.get("bolme");
      if (bolme && sections.some((s) => s.name === bolme)) {
        setSectionFilter(bolme);
      }
      if (params.get("tip") === "aciq") setTab("open");
      if (params.get("q")) setSearch(params.get("q") ?? "");
    } catch {
      // ignore
    }
  }, []);

  /* -------------------- test questions -------------------- */
  const filtered = useMemo(() => {
    const needle = normalize(search.trim());
    return questions.filter((q) => {
      if (sectionFilter !== "all" && q.bolme !== sectionFilter) return false;
      if (needle) {
        const hay = normalize(
          [
            String(q.id),
            q.sual,
            q.sual_metni ?? "",
            q.izah,
            ...OPTION_KEYS.map((k) => q.variantlar[k]),
          ].join(" "),
        );
        if (!hay.includes(needle)) return false;
      }
      return true;
    });
  }, [search, sectionFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageItems = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const resetPage = () => {
    setPage(1);
    setOpenPage(1);
  };

  const toggleOpen = (id: number) => {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const allOnPageOpen =
    pageItems.length > 0 && pageItems.every((q) => openIds.has(q.id));

  const togglePageOpen = () => {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (allOnPageOpen) pageItems.forEach((q) => next.delete(q.id));
      else pageItems.forEach((q) => next.add(q.id));
      return next;
    });
  };

  const handleDownloadPdf = async () => {
    if (pdfLoading || filtered.length === 0) return;
    setPdfLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 40));
      const mod = await import("@/lib/pdf-export");
      const scopeParts: string[] = [];
      scopeParts.push(sectionFilter === "all" ? "Bütün bölmələr" : sectionFilter);
      if (search.trim()) scopeParts.push(`axtarış: "${search.trim()}"`);
      const scopeLabel = `${scopeParts.join(" · ")} · ${filtered.length} sual`;
      let fileName = "sual-banki";
      if (sectionFilter !== "all") {
        fileName += "-" + sectionFilter.toLowerCase().replace(/\s+/g, "-");
      } else if (search.trim()) {
        fileName += "-axtaris";
      } else {
        fileName += "-1001-sual";
      }
      mod.downloadQuestionBankPdf(filtered, { scopeLabel, fileName });
    } catch (err) {
      console.error(err);
      window.alert("PDF hazırlanarkən xəta baş verdi. Yenidən cəhd edin.");
    } finally {
      setPdfLoading(false);
    }
  };

  /* -------------------- open questions -------------------- */
  const filteredOpen = useMemo(() => {
    const needle = normalize(search.trim());
    if (!needle) return openQuestions;
    return openQuestions.filter((q) =>
      normalize(`${q.nomre} ${q.sual} ${q.cavab}`).includes(needle),
    );
  }, [search]);

  const openTotalPages = Math.max(1, Math.ceil(filteredOpen.length / OPEN_PAGE_SIZE));
  const safeOpenPage = Math.min(openPage, openTotalPages);
  const openPageItems = filteredOpen.slice(
    (safeOpenPage - 1) * OPEN_PAGE_SIZE,
    safeOpenPage * OPEN_PAGE_SIZE,
  );

  const toggleOpenAnswer = (id: number) => {
    setOpenAnswerIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const allOpenOnPageOpen =
    openPageItems.length > 0 && openPageItems.every((q) => openAnswerIds.has(q.id));

  const toggleOpenPage = () => {
    setOpenAnswerIds((prev) => {
      const next = new Set(prev);
      if (allOpenOnPageOpen) openPageItems.forEach((q) => next.delete(q.id));
      else openPageItems.forEach((q) => next.add(q.id));
      return next;
    });
  };

  const handleDownloadOpenPdf = async () => {
    if (pdfLoading || filteredOpen.length === 0) return;
    setPdfLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 40));
      const mod = await import("@/lib/pdf-export");
      const scopeLabel = `Açıq suallar${
        search.trim() ? ` · axtarış: "${search.trim()}"` : ""
      } · ${filteredOpen.length} sual`;
      const fileName = search.trim()
        ? "aciq-suallar-axtaris"
        : `aciq-suallar-${filteredOpen.length}-sual`;
      mod.downloadOpenQuestionsPdf(filteredOpen, { scopeLabel, fileName });
    } catch (err) {
      console.error(err);
      window.alert("PDF hazırlanarkən xəta baş verdi. Yenidən cəhd edin.");
    } finally {
      setPdfLoading(false);
    }
  };

  return (
    <div className="container page">
      <div className="page-head">
        <div>
          <div className="kicker">Kataloq</div>
          <h1>Sual bankı</h1>
          <p>
            Test sualları içində axtarış et, bölməyə görə süzgəcdən keçir və
            cavabı izahı ilə birlikdə göstər. Açıq suallar ayrıca sekmedə
            yerləşir — onlar hələlik yalnız sual bankında göstərilir.
          </p>
        </div>
      </div>

      <div className="browse-tabs" role="tablist" aria-label="Sual növü">
        <button
          type="button"
          role="tab"
          aria-selected={tab === "test"}
          className={tab === "test" ? "is-on" : ""}
          onClick={() => {
            setTab("test");
            setSearch("");
            resetPage();
          }}
        >
          Test sualları
          <span>{questions.length}</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === "open"}
          className={tab === "open" ? "is-on" : ""}
          onClick={() => {
            setTab("open");
            setSearch("");
            resetPage();
          }}
        >
          Açıq suallar
          <span>{totalOpenQuestions}</span>
        </button>
      </div>

      {tab === "test" ? (
        <>
          <div className="card browse-panel">
            <input
              type="search"
              className="input"
              placeholder="Sual, variant, izah və ya nömrə ilə axtar…"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                resetPage();
              }}
              aria-label="Suallarda axtarış"
            />
            <select
              className="select"
              value={sectionFilter}
              onChange={(e) => {
                setSectionFilter(e.target.value);
                resetPage();
              }}
              aria-label="Bölmə seçimi"
            >
              <option value="all">Bütün bölmələr</option>
              {sections.map((s) => (
                <option key={s.name} value={s.name}>
                  {s.name} ({s.count} sual)
                </option>
              ))}
            </select>
            {(search || sectionFilter !== "all") && (
              <div
                className="browse-actions"
                style={{ marginTop: 0, gridColumn: "1 / -1" }}
              >
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => {
                    setSearch("");
                    setSectionFilter("all");
                    resetPage();
                  }}
                >
                  Filtrləri sıfırla
                </button>
              </div>
            )}
          </div>

          <div className="browse-info">
            <span>
              <b>{filtered.length}</b> sual tapıldı · səhifə {safePage} /{" "}
              {totalPages}
            </span>
            <div className="browse-actions" style={{ marginTop: 0 }}>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={togglePageOpen}
              >
                {allOnPageOpen
                  ? "Bu səhifədə cavabları gizlət"
                  : "Bu səhifədə cavabları göstər"}
              </button>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={handleDownloadPdf}
                disabled={pdfLoading || filtered.length === 0}
                title="Düzgün cavablar işarələnməklə PDF faylı yüklə"
              >
                {pdfLoading
                  ? "PDF hazırlanır..."
                  : `PDF yüklə (${filtered.length} sual)`}
              </button>
            </div>
          </div>

          {pageItems.length === 0 ? (
            <div className="card empty">
              <strong>Uyğun sual tapılmadı</strong>
              Axtarış sözünü və ya filtrləri dəyişib yenidən yoxlayın.
            </div>
          ) : (
            <div className="browse-list">
              {pageItems.map((q) => {
                const open = openIds.has(q.id);
                return (
                  <article key={q.id} className="card browse-card">
                    <div className="browse-card-top">
                      <span className="badge">№ {q.id}</span>
                      <span className="badge badge-brand">{q.bolme}</span>
                      {q.sual_metni ? (
                        <span className="badge">Siyahı tipli</span>
                      ) : null}
                    </div>
                    <QuestionStem q={q} />
                    <div className="browse-options">
                      {OPTION_KEYS.map((k) => (
                        <div
                          key={k}
                          className={`browse-option${
                            open && k === q.cavab ? " is-correct" : ""
                          }`}
                        >
                          <b>{k})</b>
                          <span>{q.variantlar[k]}</span>
                          {open && k === q.cavab ? (
                            <span
                              className="option-mark"
                              style={{ color: "var(--green-dark)" }}
                            >
                              ✓ Düzgün cavab
                            </span>
                          ) : null}
                        </div>
                      ))}
                    </div>

                    {open ? (
                      <div className="explain is-correct" style={{ marginTop: 14 }}>
                        <div className="explain-head">✓ Cavab: {q.cavab}</div>
                        <p>
                          {q.izah && q.izah.trim()
                            ? q.izah
                            : "Bu sual üçün kitabda izah verilməyib."}
                        </p>
                      </div>
                    ) : null}

                    <div className="browse-actions">
                      <button
                        type="button"
                        className={`btn btn-sm ${open ? "btn-ghost" : "btn-dark"}`}
                        onClick={() => toggleOpen(q.id)}
                      >
                        {open ? "Cavabı gizlət" : "Cavabı göstər"}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {totalPages > 1 ? (
            <div className="pagination">
              <button
                type="button"
                className="btn btn-outline btn-sm"
                disabled={safePage <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
              >
                ← Əvvəlki
              </button>
              <span>
                {safePage} / {totalPages}
              </span>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                disabled={safePage >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              >
                Növbəti →
              </button>
            </div>
          ) : null}
        </>
      ) : (
        <>
          <div className="card browse-panel browse-panel--open">
            <input
              type="search"
              className="input"
              placeholder="Açıq sual, cavab və ya nömrə ilə axtar…"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setOpenPage(1);
              }}
              aria-label="Açıq suallarda axtarış"
            />
            <div className="open-scope">
              <b>Bütün açıq suallar</b>
              <span>· {totalOpenQuestions} sual</span>
            </div>
            {search ? (
              <div
                className="browse-actions"
                style={{ marginTop: 0, gridColumn: "1 / -1" }}
              >
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => {
                    setSearch("");
                    setOpenPage(1);
                  }}
                >
                  Axtarışı sıfırla
                </button>
              </div>
            ) : null}
          </div>

          <div className="browse-info">
            <span>
              <b>{filteredOpen.length}</b> açıq sual tapıldı · səhifə{" "}
              {safeOpenPage} / {openTotalPages}
            </span>
            <div className="browse-actions" style={{ marginTop: 0 }}>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={toggleOpenPage}
              >
                {allOpenOnPageOpen
                  ? "Bu səhifədə cavabları gizlət"
                  : "Bu səhifədə cavabları göstər"}
              </button>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={handleDownloadOpenPdf}
                disabled={pdfLoading || filteredOpen.length === 0}
                title="Açıq sualları nümunəvi cavablarla PDF kimi yüklə"
              >
                {pdfLoading
                  ? "PDF hazırlanır..."
                  : `PDF yüklə (${filteredOpen.length} sual)`}
              </button>
            </div>
          </div>

          {openPageItems.length === 0 ? (
            <div className="card empty">
              <strong>Uyğun açıq sual tapılmadı</strong>
              Axtarış sözünü dəyişib yenidən yoxlayın.
            </div>
          ) : (
            <div className="browse-list">
              {openPageItems.map((q) => {
                const open = openAnswerIds.has(q.id);
                return (
                  <article key={q.id} className="card browse-card open-card">
                    <div className="browse-card-top">
                      <span className="badge badge-brand">Açıq sual {q.nomre}</span>
                      <span className="badge">Açıq suallar</span>
                    </div>
                    <h2 className="q-title">{q.sual}</h2>
                    {open ? (
                      <div className="explain is-correct open-answer">
                        <div className="explain-head">Nümunəvi cavab</div>
                        <p>{q.cavab}</p>
                      </div>
                    ) : null}
                    <div className="browse-actions">
                      <button
                        type="button"
                        className={`btn btn-sm ${open ? "btn-ghost" : "btn-dark"}`}
                        onClick={() => toggleOpenAnswer(q.id)}
                      >
                        {open ? "Cavabı gizlət" : "Cavabı göstər"}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {openTotalPages > 1 ? (
            <div className="pagination">
              <button
                type="button"
                className="btn btn-outline btn-sm"
                disabled={safeOpenPage <= 1}
                onClick={() => setOpenPage((p) => Math.max(1, p - 1))}
              >
                ← Əvvəlki
              </button>
              <span>
                {safeOpenPage} / {openTotalPages}
              </span>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                disabled={safeOpenPage >= openTotalPages}
                onClick={() => setOpenPage((p) => Math.min(openTotalPages, p + 1))}
              >
                Növbəti →
              </button>
            </div>
          ) : null}
        </>
      )}
    </div>
  );
}
