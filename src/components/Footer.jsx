import { useLanguage } from "../lib/LanguageContext";
import { profile } from "../data/profile";
import { socialIcon } from "../lib/icons";
import VisitorCounter from "./VisitorCounter";
import EmailChooser from "./EmailChooser";

export default function Footer() {
  const { t } = useLanguage();
  return (
    <footer id="footer" className="footer">
      <button
        type="button"
        className="to-top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <i className="bi bi-chevron-up" aria-hidden="true" />
        <span>{t.footer.backToTop}</span>
      </button>

      <div className="foot-social">
        {profile.socials.map((s) => (
          <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} title={s.label}>
            <i className={`bi ${socialIcon(s.label)}`} />
          </a>
        ))}
<EmailChooser className="soc" aria-label={t.site.hero.email}>
  <svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true">
    <path
      fill="currentColor"
      d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z"
    />
  </svg>
</EmailChooser>
      </div>

      <p className="copy">
        ©{new Date().getFullYear()} <strong>{profile.name}</strong> {t.site.footer.rights}
      </p>
      <div className="footer-visitors">
        <VisitorCounter />
      </div>
    </footer>
  );
}
