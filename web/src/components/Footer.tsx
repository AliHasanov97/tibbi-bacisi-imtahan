import Link from "next/link";

function DocIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <rect x="4" y="3" width="16" height="18" rx="2" />
      <path d="M8 8h8M8 12h8M8 16h5" strokeLinecap="round" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="m8 12.5 2.5 2.5L16 9.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function LayersIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="m12 3 9 5-9 5-9-5 9-5Z" strokeLinejoin="round" />
      <path d="m3 13 9 5 9-5M3 17.5 12 22l9-4.5" strokeLinejoin="round" />
    </svg>
  );
}

function BoltIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" strokeLinejoin="round" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-services">
        <div className="footer-services-inner">
          <div className="footer-service-card">
            <span className="footer-service-icon">
              <DocIcon />
            </span>
            <div>
              <h3>1001 sual</h3>
              <p>Kitabın bütün test sualları elektron formada</p>
            </div>
          </div>
          <div className="footer-service-card">
            <span className="footer-service-icon">
              <CheckIcon />
            </span>
            <div>
              <h3>İzahlı cavablar</h3>
              <p>Hər sualın cavabı izahla əsaslandırılıb</p>
            </div>
          </div>
          <div className="footer-service-card">
            <span className="footer-service-icon">
              <LayersIcon />
            </span>
            <div>
              <h3>7 bölmə</h3>
              <p>Bölmələr üzrə ayrılmış tematik bank</p>
            </div>
          </div>
          <div className="footer-service-card">
            <span className="footer-service-icon">
              <BoltIcon />
            </span>
            <div>
              <h3>Öyrənmə və imtahan</h3>
              <p>İki rejim, taymer, nəticə təhlili</p>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-main">
        <div>
          <div className="footer-brand">
            <span className="logo-mark" aria-hidden="true">
              +
            </span>
            Tibbi Bacısı
          </div>
          <p className="footer-about">
            “Tibbi bacısı ixtisası üzrə nümunəvi test sualları” kitabçası əsasında
            hazırlanmış rəqəmsal imtahan bankı. Bölmələr üzrə məşq et, sınaq
            imtahanları ver və biliklərini izahlarla möhkəmləndir.
          </p>
        </div>

        <div className="footer-column">
          <div className="footer-column-title">Naviqasiya</div>
          <ul>
            <li>
              <Link href="/">Ana səhifə</Link>
            </li>
            <li>
              <Link href="/exam">İmtahan qur</Link>
            </li>
            <li>
              <Link href="/browse">Sual bankı</Link>
            </li>
          </ul>
        </div>

      </div>

      <div className="footer-bottom">
        <div className="footer-bottom-inner">
          <span>© 2026 Tibbi Bacısı İmtahan Bankı · Tədris məqsədilə hazırlanıb</span>
          <span>1001 sual · 7 bölmə · izahlarla</span>
        </div>
      </div>
    </footer>
  );
}
