import type { Metadata } from "next";
import Link from "next/link";
import { skillTopics, skillsMeta, totalSkillTopics } from "@/lib/data";

export const metadata: Metadata = {
  title: "Peşə bacarıqları",
  description:
    "Tibb bacıları və feldşerlər üçün müsahibə mərhələsində soruşulan peşə bacarıqları: nəbz, arterial təzyiq, inyeksiya texnikaları.",
};

export default function SkillsPage() {
  return (
    <div className="container page">
      <div className="page-head">
        <div>
          <div className="kicker">Müsahibəyə hazırlıq</div>
          <h1>{skillsMeta.basliq}</h1>
          <p>{skillsMeta.altbasliq}.</p>
        </div>
        <span className="badge badge-brand">{totalSkillTopics} mövzu</span>
      </div>

      <div className="skills-intro card">
        <span className="info-mark" aria-hidden="true">
          i
        </span>
        <p>
          Bu bölmədəki mövzular kitabın 141–156-cı səhifələrindəki peşə
          bacarıqları üzrə materiallar əsasında hazırlanıb. Hər mövzu ayrıca
          səhifə kimi təqdim olunur: nəzəri izah, təchizat, addımlar və
          əlavələr.
        </p>
      </div>

      <div className="skills-grid">
        {skillTopics.map((t, i) => (
          <Link key={t.slug} href={`/skills/${t.slug}`} className="skill-card card">
            <div className="skill-card-top">
              <span className="skill-card-num">{String(i + 1).padStart(2, "0")}</span>
              <span className="badge badge-brand">{t.nomre}</span>
            </div>
            <h2>{t.basliq}</h2>
            <p>{t.qisa}</p>
            <div className="skill-card-foot">
              <span className="badge">{t.menbe}</span>
              <span className="skill-card-arrow" aria-hidden="true">
                →
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
