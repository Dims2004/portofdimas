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
        <EmailChooser className="foot-mail" aria-label="Email">
          <i className="bi bi-envelope" />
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
