import { useLanguage } from "../lib/LanguageContext";
import { withBase } from "../lib/assetPath";
import { socialIcon } from "../lib/icons";
import { profile } from "../data/profile";
import EmailChooser from "./EmailChooser";
import Divider from "./Divider";
import PortfolioDownload from "./PortfolioDownload";
import { scrollToId } from "./Header";

function Socials() {
  const { t } = useLanguage();
  return (
    <div className="social-links">
<EmailChooser className="soc" aria-label={t.site.hero.email}>
  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
    <path
      fill="currentColor"
      d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z"
    />
  </svg>
</EmailChooser>
      {profile.socials.map((s) => (
        <a key={s.label} className="soc" href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} title={s.label}>
          <i className={`bi ${socialIcon(s.label)}`} />
        </a>
      ))}
    </div>
  );
}

export default function Hero() {
  const { t } = useLanguage();

  return (
    <>
    <section id="hero" className="hero">
      <div className="hero-dark" aria-hidden="true" />

      <img
        className="hero-photo"
        src={withBase(profile.heroPhoto)}
        alt={profile.name}
        fetchPriority="high"
        draggable={false}
      />

      {/* Desktop: teks di sisi abu-abu */}
      <div className="hero-left">
        <p className="hi">{t.hero.greeting}</p>
        <h1>{profile.name}</h1>
        <p className="role">{t.hero.tags.join(" / ")}</p>
        <Socials />
      </div>

      {/* HP: teks di tengah atas foto */}
      <div className="hero-mobile">
        <p className="mini">{t.site.hero.myNameIs} {profile.shortName}</p>
        <h1>{t.hero.role}</h1>
        <Divider light />
        <Socials />
      </div>
    </section>

    {/* Pita gelap di bawah hero (di desain: "IT BERRIES") */}
    <section className="band">
      <div className="container band-in">
        <h2>{t.hero.badgeMeta}</h2>
        <p>{t.hero.body}</p>
        <div className="bar-btns">
          <button type="button" className="bar-btn" onClick={() => scrollToId("about")}>{t.site.band.readMore}</button>
          <a className="bar-btn" href={withBase(profile.cv)} target="_blank" rel="noopener noreferrer">{t.hero.ctaCv}</a>
          <PortfolioDownload className="bar-btn" />
        </div>
      </div>
      <div className="it-mark" aria-hidden="true"><span>IT</span></div>
    </section>
    </>
  );
}
