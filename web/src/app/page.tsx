import Link from "next/link";
import {
  answeredKeyCount,
  questions,
  sections,
  totalQuestions,
} from "@/lib/data";

function IconDoc() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <rect x="4" y="3" width="16" height="18" rx="2" />
      <path d="M8 8h8M8 12h8M8 16h5" strokeLinecap="round" />
    </svg>
  );
}

function IconCheck() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="m8 12.5 2.5 2.5L16 9.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function IconLayers() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="m12 3 9 5-9 5-9-5 9-5Z" strokeLinejoin="round" />
      <path d="m3 13 9 5 9-5M3 17.5 12 22l9-4.5" strokeLinejoin="round" />
    </svg>
  );
}

function IconMoon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5Z" strokeLinejoin="round" />
    </svg>
  );
}

export default function HomePage() {
  const withExplanation = questions.filter((q) => q.izah && q.izah.trim()).length;
  const listCount = questions.filter((q) => q.sual_metni).length;
  const keyPercent = Math.round((answeredKeyCount / totalQuestions) * 100);

  return (
    <>
      <section className="hero-banner">
        <div className="hero-inner">
          <div>
            <span className="hero-kicker">Tibbi bacısı ixtisası · nümunəvi test bankı</span>
            <h1>
              Tibbi bacısı ixtisası üzrə <span>test sualları</span>
            </h1>
            <p className="hero-lead">
              Kitabdakı bütün test sualları elektron formata köçürülüb, cavablar və
              izahlarla tamamlanıb. Bölmələr üzrə sınaq imtahanı ver, səhvlərini
              təhlil et və ya sual bankında istədiyini tez tap.
            </p>
            <div className="hero-features">
              <span className="hero-feature">Real imtahan: 60 test sualı</span>
              <span className="hero-feature">Öyrənmə rejimi</span>
              <span className="hero-feature">Sual aralığı seçimi</span>
              <span className="hero-feature">İzahlı təhlil</span>
            </div>
            <div className="hero-cta">
              <Link href="/exam?rejim=real" className="btn btn-white btn-lg">
                Real imtahana başla →
              </Link>
              <Link href="/browse" className="btn btn-outline-light btn-lg">
                Sual bankına bax
              </Link>
            </div>
            <div className="hero-meta">
              <span>
                <b>{totalQuestions}</b> sual
              </span>
              <span>
                <b>{sections.length}</b> bölmə
              </span>
              <span>
                <b>{withExplanation}</b> izah
              </span>
              <span>
                <b>{listCount}</b> siyahı tipli sual
              </span>
            </div>
          </div>

          <div className="hero-art" aria-hidden="true">
            <div className="hero-simple">
              <div className="hero-simple-label">Test bankı</div>
              <div className="hero-simple-number">1001</div>
              <div className="hero-simple-caption">nümunəvi test sualı</div>
              <div className="hero-simple-tags">
                <span>7 bölmə</span>
                <span>1000 izah</span>
                <span>PDF yükləmə</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="homepage-content">
        <div className="container">
          <div className="quick-strip">
            <div>
              <div className="quick-strip-title">Bölmə seç və dərhal başla</div>
              <div className="quick-chips">
                {sections.map((s) => (
                  <Link
                    key={s.name}
                    href={`/exam?bolme=${encodeURIComponent(s.name)}`}
                    className="quick-chip"
                  >
                    {s.name}
                    <span className="muted" style={{ fontSize: 12 }}>
                      {s.count}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
            <div className="quick-strip-cta">
              <Link href="/exam?bolme=all" className="btn btn-primary">
                Qarışıq imtahana başla →
              </Link>
            </div>
          </div>

          <div className="trust-bar">
            <div className="trust-item">
              <span className="trust-icon">
                <IconDoc />
              </span>
              <span className="trust-text">
                <b>1001 sual</b>
                <small>Kitabın tam test bankı</small>
              </span>
            </div>
            <div className="trust-item">
              <span className="trust-icon">
                <IconCheck />
              </span>
              <span className="trust-text">
                <b>İzahlı cavablar</b>
                <small>{keyPercent}% rəsmi açarla uyğun</small>
              </span>
            </div>
            <div className="trust-item">
              <span className="trust-icon">
                <IconLayers />
              </span>
              <span className="trust-text">
                <b>7 tematik bölmə</b>
                <small>Bölmə üzrə ayrılmış bank</small>
              </span>
            </div>
            <div className="trust-item">
              <span className="trust-icon">
                <IconMoon />
              </span>
              <span className="trust-text">
                <b>Öyrənmə və imtahan</b>
                <small>İki rejim, taymer, təhlil</small>
              </span>
            </div>
          </div>

          <section className="home-section">
            <div className="block-head">
              <div>
                <h2>Bölmələr üzrə hazırlaş</h2>
                <p>İstədiyin bölmənin üzərinə kliklə və həmin bölmədən sınaq qur.</p>
              </div>
              <Link href="/browse" className="btn btn-outline btn-sm">
                Bütün suallara bax →
              </Link>
            </div>

            <div className="cat-panel">
              <div className="cat-panel-head">
                <h3>Mündəricat</h3>
                <Link href="/exam?bolme=all">Hamısından imtahan qur →</Link>
              </div>
              <div className="cat-tiles">
                {sections.map((s) => (
                  <Link
                    key={s.name}
                    href={`/exam?bolme=${encodeURIComponent(s.name)}`}
                    className="cat-tile"
                  >
                    <span className="cat-tile-num">{s.shortName.replace("B", "")}</span>
                    <span className="cat-tile-body">
                      <strong>{s.name}</strong>
                      <small>
                        № {s.firstId}–{s.lastId} · {s.count} sual
                      </small>
                    </span>
                    <span className="cat-tile-arrow" aria-hidden="true">
                      ›
                    </span>
                  </Link>
                ))}
                <Link href="/exam?bolme=all" className="cat-tile is-featured">
                  <span className="cat-tile-num">∞</span>
                  <span className="cat-tile-body">
                    <strong>Qarışıq imtahan</strong>
                    <small>Bütün bölmələr · {totalQuestions} sual</small>
                  </span>
                  <span className="cat-tile-arrow" aria-hidden="true">
                    ›
                  </span>
                </Link>
              </div>
            </div>
          </section>
        </div>

        <section className="promo-band">
          <div className="promo-inner">
            <div>
              <span className="promo-kicker">Real imtahan rejimi</span>
              <h2>60 qarışıq test sualı ilə real imtahan sınağı</h2>
              <p>
                Bütün bölmələrdən təsadüfi 60 test sualı alt-alta verilir. Cavabları
                sərbəst dəyişmək olar, imtahanı istənilən an yekunlaşdırıb nəticəni və
                izahları görə bilərsən. 5 açıq sual tezliklə əlavə olunacaq.
              </p>
              <div className="promo-actions">
                <Link href="/exam?rejim=real" className="btn btn-primary btn-lg">
                  Real imtahana başla →
                </Link>
                <Link href="/exam" className="btn btn-outline-light btn-lg">
                  Digər imtahan növləri
                </Link>
              </div>
            </div>
            <div className="promo-stats" aria-hidden="true">
              <div className="promo-stat">
                <strong>60</strong>
                <span>qarışıq test sualı</span>
              </div>
              <div className="promo-stat">
                <strong>5</strong>
                <span>açıq sual (tezliklə)</span>
              </div>
              <div className="promo-stat">
                <strong>7</strong>
                <span>bütün bölmələr</span>
              </div>
            </div>
          </div>
        </section>

        <div className="container">
          <div className="info-strip" role="note">
            <span className="info-mark" aria-hidden="true">
              ✓
            </span>
            <div>
              <strong>Cavab açarı:</strong> bütün 1001 sualın cavabı kitabın
              arxasındakı rəsmi cavab açarına (124–126-cı səhifələr) əsasən
              göstərilir. Hər sualın izahı orijinal kitabdakı mətndir. Sual
              bankında ayrıca 151 açıq sual, yeni bölmədə isə 6 peşə bacarığı
              mövzusu da var.
            </div>
          </div>

          <div className="extra-grid">
            <Link href="/browse?tip=aciq" className="extra-card">
              <span className="extra-card-icon" aria-hidden="true">
                ?
              </span>
              <span className="extra-card-body">
                <strong>Açıq suallar · 151 sual</strong>
                <small>
                  Kitabın 127–140-cı səhifələrindəki açıq suallar nümunəvi
                  cavabları ilə sual bankında
                </small>
              </span>
              <span className="extra-card-arrow" aria-hidden="true">
                →
              </span>
            </Link>
            <Link href="/skills" className="extra-card">
              <span className="extra-card-icon" aria-hidden="true">
                ✦
              </span>
              <span className="extra-card-body">
                <strong>Peşə bacarıqları · 6 mövzu</strong>
                <small>
                  Nəbz, arterial təzyiq və inyeksiya texnikaları — addım-addım
                  təlim materialları
                </small>
              </span>
              <span className="extra-card-arrow" aria-hidden="true">
                →
              </span>
            </Link>
          </div>

          <section className="home-section">
            <div className="block-head">
              <div>
                <h2>Necə işləyir?</h2>
                <p>Üç sadə addımda hazırlaşmağa başla.</p>
              </div>
            </div>
            <div className="steps">
              <div className="step">
                <div className="step-num">01</div>
                <h4>Bölməni və rejimi seç</h4>
                <p>
                  Bir və ya bir neçə bölmə seç, sual sayını təyin et. Öyrənmə
                  rejimində hər cavabdan dərhal sonra izahı görəcəksən.
                </p>
              </div>
              <div className="step">
                <div className="step-num">02</div>
                <h4>Sualları cavablandır</h4>
                <p>
                  İmtahan rejimində cavabları sonda yoxlayacaqsan. Sual palitrası
                  və klaviatura qısayolları işini asanlaşdırır.
                </p>
              </div>
              <div className="step">
                <div className="step-num">03</div>
                <h4>Nəticəni təhlil et</h4>
                <p>
                  Səhv və boş buraxdığın sualları izahlarla birgə nəzərdən keçir,
                  biliklərini möhkəmləndir.
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
