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
        <i className="bi bi-at" />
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
