import { useState } from "react";
import { useLanguage } from "../lib/LanguageContext";
import { withBase } from "../lib/assetPath";
import { profile } from "../data/profile";
import { certificates, getCertificate } from "../data/certificates";
import { brandIcon, toolIcon } from "../lib/icons";
import Reveal from "./Reveal";
import SectionTitle from "./SectionTitle";
import Lightbox from "./Lightbox";

function Logo({ name }) {
  const b = brandIcon(name);
  if (b) {
    return (
      <svg viewBox="0 0 24 24" className="skill-logo" role="img" aria-label={name}>
        <path fill={b.color} d={b.path} />
      </svg>
    );
  }
  return <i className={`bi ${toolIcon(name)} skill-logo skill-bi`} aria-hidden="true" />;
}

export default function Skills() {
  const { t, lang } = useLanguage();
  const k = t.site.skills;
  const [lb, setLb] = useState(null);

  const certs = certificates.map((c) => getCertificate(c, lang));
  const certImages = certs.filter((c) => c.image).map((c) => ({ src: c.image, alt: c.title, caption: c.title, sub: c.issuer }));

  return (
    <section id="skills" className="skills section">
      <SectionTitle title={k.title} />

      <Reveal className="container skills-in" delay={100}>
        <h3 className="group-title">{k.now}:</h3>
        <ul className="skill-grid">
          {profile.tools.map((n) => (
            <li key={n}><Logo name={n} /><span>{n}</span></li>
          ))}
        </ul>

        <h3 className="group-title">{k.tech}:</h3>
        <ul className="skill-grid">
          {profile.projectTech.map((n) => (
            <li key={n}><Logo name={n} /><span>{n}</span></li>
          ))}
        </ul>

        <h3 className="group-title">{k.certs}:</h3>
        <ul className="skill-grid certs">
          {certs.map((c) => (
            <li key={c.slug || c.title}>
              <button
                type="button"
                className="cert-btn"
                disabled={!c.image}
                aria-label={c.title}
                onClick={() => setLb(certImages.findIndex((x) => x.src === c.image))}
              >
                {c.image ? (
                  <img src={withBase(c.image)} alt="" loading="lazy" onError={(e) => (e.currentTarget.style.visibility = "hidden")} />
                ) : (
                  <i className="bi bi-award skill-logo skill-bi" aria-hidden="true" />
                )}
              </button>
              <span>{c.title}</span>
            </li>
          ))}
        </ul>
      </Reveal>

      <Lightbox images={certImages} index={lb} onClose={() => setLb(null)} onNavigate={setLb} />
    </section>
  );
}
