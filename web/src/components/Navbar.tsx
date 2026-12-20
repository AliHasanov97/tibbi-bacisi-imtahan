"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" strokeLinecap="round" />
    </svg>
  );
}

function SkillsIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M12 3 3 7.5 12 12l9-4.5L12 3Z" strokeLinejoin="round" />
      <path d="M3 12.5 12 17l9-4.5M3 17 12 21.5 21 17" strokeLinejoin="round" />
    </svg>
  );
}

function HomeIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M3 10.5 12 3l9 7.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M5 9.5V20h5v-6h4v6h5V9.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ExamIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <rect x="4" y="3" width="16" height="18" rx="2" />
      <path d="M8 8h8M8 12h8M8 16h5" strokeLinecap="round" />
    </svg>
  );
}

function BankIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5v-15Z" strokeLinejoin="round" />
      <path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5" strokeLinejoin="round" />
      <path d="M9 8h7M9 12h5" strokeLinecap="round" />
    </svg>
  );
}

const links = [
  { href: "/", label: "Ana səhifə", icon: <HomeIcon />, exact: true },
  { href: "/exam", label: "İmtahan", icon: <ExamIcon /> },
  { href: "/browse", label: "Sual bankı", icon: <BankIcon /> },
  { href: "/skills", label: "Peşə bacarıqları", icon: <SkillsIcon /> },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <>
      <div className="topbar">
        <div className="topbar-inner">
          <div className="topbar-links">
            <Link href="/">Tibbi bacısı ixtisası üzrə nümunəvi test bankı</Link>
            <span className="topbar-muted">1001 sual · cavablar və izahlarla</span>
          </div>
          <div className="topbar-right">
            <span className="topbar-chip topbar-chip--white">1001 sual</span>
            <span className="topbar-chip topbar-chip--green">7 bölmə</span>
          </div>
        </div>
      </div>

      <header className="site-header">
        <div className="header-inner">
          <Link href="/" className="header-logo" aria-label="Ana səhifə">
            <span className="logo-mark" aria-hidden="true">
              +
            </span>
            <span className="logo-text">
              Tibbi
              <strong>Bacısı</strong>
              <small>İmtahan bankı</small>
            </span>
          </Link>

          <div className="header-search">
            <form className="search-form" action="/browse" method="get">
              <input
                type="text"
                name="q"
                placeholder="Sual, variant və ya nömrə axtar..."
                aria-label="Suallarda axtarış"
                autoComplete="off"
              />
              <button type="submit" aria-label="Axtar">
                <SearchIcon />
              </button>
            </form>
          </div>

          <nav className="header-actions" aria-label="Əsas naviqasiya">
            {links.map((link) => {
              const active = link.exact
                ? pathname === link.href
                : pathname === link.href || pathname.startsWith(link.href + "/");
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`header-action${active ? " is-active" : ""}`}
                  aria-current={active ? "page" : undefined}
                >
                  {link.icon}
                  <span className="header__action-label">{link.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      </header>
    </>
  );
}
