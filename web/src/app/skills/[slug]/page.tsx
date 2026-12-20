import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getSkillTopic, skillTopics } from "@/lib/data";
import type { SkillBlock, SkillStep } from "@/lib/types";

export function generateStaticParams() {
  return skillTopics.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const topic = getSkillTopic(slug);
  if (!topic) return { title: "Peşə bacarıqları" };
  return { title: `${topic.basliq} — Peşə bacarıqları`, description: topic.qisa };
}

function isStep(item: string | SkillStep): item is SkillStep {
  return typeof item === "object" && item !== null && "metn" in item;
}

function Block({ block }: { block: SkillBlock }) {
  switch (block.tip) {
    case "h":
      return <h2 className="skill-h">{block.metn}</h2>;
    case "p":
      return <p className="skill-p">{block.metn}</p>;
    case "ul":
      return (
        <div className="skill-block">
          {block.basliq ? <h3 className="skill-sub">{block.basliq}</h3> : null}
          <ul className="skill-ul">
            {(block.maddeler ?? []).map((item, i) => (
              <li key={i}>{isStep(item) ? item.metn : item}</li>
            ))}
          </ul>
        </div>
      );
    case "ol":
      return (
        <div className="skill-block">
          {block.basliq ? <h3 className="skill-sub">{block.basliq}</h3> : null}
          <ol className="skill-ol">
            {(block.maddeler ?? []).map((item, i) => (
              <li key={i}>
                {typeof item === "string" ? item : (
                  <>
                    <span>{item.metn}</span>
                    {item.elave ? <span className="skill-note">{item.elave}</span> : null}
                  </>
                )}
              </li>
            ))}
          </ol>
        </div>
      );
    case "steps":
      return (
        <div className="skill-block">
          {block.basliq ? <h2 className="skill-h">{block.basliq}</h2> : null}
          <div className="skill-steps">
            {(block.maddeler ?? []).map((item, i) => {
              const step: SkillStep = isStep(item) ? item : { metn: item };
              return (
                <div className="skill-step" key={i}>
                  <span className="skill-step-num">{step.nomre ?? i + 1}</span>
                  <div className="skill-step-body">
                    <p>{step.metn}</p>
                    {step.elave ? <div className="skill-note">{step.elave}</div> : null}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      );
    case "table":
      return (
        <div className="skill-block">
          {block.basliq ? <h3 className="skill-sub">{block.basliq}</h3> : null}
          <div className="skill-table-wrap">
            <table className="skill-table">
              <tbody>
                {(block.cedvel ?? []).map((row, ri) => (
                  <tr key={ri}>
                    {row.map((cell, ci) => (
                      <td key={ci} className={ci === 0 ? "skill-table-key" : ""}>
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      );
    default:
      return null;
  }
}

export default async function SkillDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const topic = getSkillTopic(slug);
  if (!topic) notFound();

  const idx = skillTopics.findIndex((t) => t.slug === slug);
  const prev = idx > 0 ? skillTopics[idx - 1] : null;
  const next = idx < skillTopics.length - 1 ? skillTopics[idx + 1] : null;

  return (
    <div className="container page">
      <Link href="/skills" className="skill-back">
        ← Bütün peşə bacarıqları
      </Link>

      <div className="skill-hero card">
        <div>
          <div className="skill-hero-meta">
            <span className="badge badge-brand">{topic.nomre}</span>
            <span className="badge">{topic.menbe}</span>
          </div>
          <h1>{topic.basliq}</h1>
          <p>{topic.qisa}</p>
        </div>
        <div className="skill-hero-badge" aria-hidden="true">
          {String(idx + 1).padStart(2, "0")}
        </div>
      </div>

      <article className="card skill-article">
        {topic.sekiller?.map((s, i) => (
          <figure className="skill-figure" key={i}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={s.src} alt={s.alt} loading="lazy" />
            {s.izah ? <figcaption>{s.izah}</figcaption> : null}
          </figure>
        ))}
        {topic.bloklar.map((b, i) => (
          <Block key={i} block={b} />
        ))}
      </article>

      <nav className="skill-nav" aria-label="Digər mövzular">
        {prev ? (
          <Link href={`/skills/${prev.slug}`} className="card skill-nav-card">
            <span>← Əvvəlki mövzu</span>
            <strong>{prev.basliq}</strong>
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link href={`/skills/${next.slug}`} className="card skill-nav-card is-next">
            <span>Növbəti mövzu →</span>
            <strong>{next.basliq}</strong>
          </Link>
        ) : null}
      </nav>
    </div>
  );
}
