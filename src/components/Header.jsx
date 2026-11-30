import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useLanguage } from "../lib/LanguageContext";

// id = id section di halaman utama, key = kunci teks di t.site.nav
export const NAV = [
  { id: "about", key: "about" },
  { id: "skills", key: "skills" },
  { id: "experience", key: "experience" },
  { id: "portfolio", key: "portfolio" },
];

export const scrollToId = (id) => {
  if (id === "hero") {
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
};

// Logo monogram (pengganti logo "G" di desain)
export function Logo() {
  return (
    <svg viewBox="0 0 64 40" width="44" height="28" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 6h12c8 0 13 6 13 14s-5 14-13 14H6V6z" />
      <path d="M40 34V6h20M40 20h14" />
    </svg>
  );
}

export default function Header() {
  const { t, lang, toggleLang } = useLanguage();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const onHome = pathname === "/";
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  // Di hero bar transparan; setelah digulir (atau di halaman detail) jadi bar hitam
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const goTo = (e, id) => {
    e.preventDefault();
    setOpen(false);
    if (onHome) scrollToId(id);
    else navigate("/", { state: { scrollTo: id } });
  };

  const isEn = lang === "en";
  const cls = ["site-header", solid || !onHome ? "solid" : "", open ? "open" : ""].join(" ").trim();

  return (
    <header id="header" className={cls}>
      <div className="bar">
        <a href="#/" className="brand" aria-label="Beranda" onClick={(e) => goTo(e, "hero")}>
          <Logo />
        </a>

        <button type="button" className="menu-btn" aria-label="Menu" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
          <i className={`bi ${open ? "bi-x-lg" : "bi-list"}`} />
        </button>

        <nav id="navmenu" className="mainnav" aria-label="Menu utama">
          <ul>
            {NAV.map((n) => (
              <li key={n.id}>
                <a href="#/" onClick={(e) => goTo(e, n.id)}>{t.site.nav[n.key]}</a>
              </li>
            ))}
            <li className="nav-lang">
              <button type="button" className="lang-switch" role="switch" aria-checked={isEn} aria-label="Ganti bahasa / Switch language" onClick={toggleLang}>
                <b className={!isEn ? "on" : ""}>ID</b>
                <i />
                <b className={isEn ? "on" : ""}>EN</b>
              </button>
            </li>
            <li className="nav-cta">
              <a href="#/" className="pill" onClick={(e) => goTo(e, "contact")}>{t.site.nav.contact}</a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
