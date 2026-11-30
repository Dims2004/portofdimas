import { useState } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../lib/LanguageContext";
import { withBase } from "../lib/assetPath";
import { internships, organizations, getItem } from "../data/experience";
import Reveal from "./Reveal";
import SectionTitle from "./SectionTitle";
import Divider from "./Divider";
import Lightbox from "./Lightbox";

export default function Experience() {
  const { t, lang } = useLanguage();
  const [lb, setLb] = useState(null);

  const interns = internships.map((i) => getItem(i, lang));
  const orgs = organizations.map((o) => getItem(o, lang));

  // Gambar sertifikat organisasi untuk lightbox
  const images = orgs.flatMap((o) =>
    (o.thumbs || []).map((th) => ({ src: th.image, alt: th[lang], caption: th[lang], sub: o.title }))
  );

  return (
    <section id="experience" className="experience section">
      <SectionTitle title={t.site.nav.experience} />

      <Reveal className="container exp-in" delay={100}>
        <h3 className="group-title">{t.experience.title}:</h3>
        <ul className="exp-list">
          {interns.map((i) => (
            <li className="exp-card" key={i.slug}>
              <span className="exp-chip">{i.chip}</span>
              <h3>{i.role}</h3>
              <p className="exp-org">{i.org}</p>
              {i.period && <p className="exp-period">{i.period}</p>}
              <p className="exp-text">{i.summary}</p>
              {i.detailTo && (
                <div className="exp-actions">
                  <Link to={i.detailTo} className="bar-btn dark">{t.experience.detail}</Link>
                </div>
              )}
            </li>
          ))}
        </ul>

        <h3 className="group-title">{t.organization.title}:</h3>
        <ul className="exp-list">
          {orgs.map((o) => (
            <li className="exp-card" key={o.slug}>
              {o.period && <span className="exp-chip">{o.period}</span>}
              <h3>{o.title}</h3>
              <p className="exp-org">{o.org}</p>
              <ul className="exp-bullets">
                {o.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
              {o.tags && (
                <div className="exp-tags">
                  {o.tags.map((x) => (
                    <span key={x}>{x}</span>
                  ))}
                </div>
              )}
              {o.thumbs?.length > 0 && (
                <div className="exp-thumbs">
                  {o.thumbs.map((th) => (
                    <button
                      key={th.image}
                      type="button"
                      className="cert-btn"
                      aria-label={`${t.organization.zoom}: ${th[lang]}`}
                      onClick={() => setLb(images.findIndex((x) => x.src === th.image))}
                    >
                      <img src={withBase(th.image)} alt="" loading="lazy" onError={(e) => (e.currentTarget.style.visibility = "hidden")} />
                    </button>
                  ))}
                </div>
              )}
            </li>
          ))}
        </ul>
      </Reveal>

      <Divider />
      <Lightbox images={images} index={lb} onClose={() => setLb(null)} onNavigate={setLb} />
    </section>
  );
}
