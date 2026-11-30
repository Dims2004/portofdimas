import { useState } from "react";
import { useLanguage } from "../lib/LanguageContext";
import { profile } from "../data/profile";
import { internships, organizations, getItem } from "../data/experience";
import { serviceIcons } from "../lib/icons";
import Reveal from "./Reveal";
import SectionTitle from "./SectionTitle";
import Divider from "./Divider";

export default function About() {
  const { t, lang } = useLanguage();
  const a = t.about;
  const s = t.site.about;
  const [open, setOpen] = useState(false);

  const interns = internships.map((i) => getItem(i, lang));
  const orgs = organizations.map((o) => getItem(o, lang));

  return (
    <section id="about" className="about section">
      <SectionTitle title={a.title} />
      <Reveal className="container about-in" delay={100}>
        <p className="lead-text">{a.p1}</p>

        {open && (
          <div className="about-more">
            <p>{a.p2}</p>
            <p>{a.standP1} {a.standP2}</p>

            <h4>{a.eduTitle}</h4>
            <p>
              <strong>{a.eduDegree}</strong> — {a.eduSchool} ({a.eduPeriod})<br />
              {a.eduGpa} · {a.eduFocus}
            </p>

            <h4>{t.site.resume.internship}</h4>
            <ul>
              {interns.map((i) => (
                <li key={i.slug}><strong>{i.role}</strong> — {i.org}</li>
              ))}
            </ul>

            <h4>{t.site.resume.organization}</h4>
            <ul>
              {orgs.map((o) => (
                <li key={o.slug}><strong>{o.title}</strong>{o.period ? ` (${o.period})` : ""} — {o.org}</li>
              ))}
            </ul>
          </div>
        )}

        <button type="button" className="bar-btn dark" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
          {open ? s.close : s.explore}
        </button>
      </Reveal>

      <Divider />

      <Reveal className="container services" delay={100}>
        {a.services.map((it, i) => (
          <div className="service" key={it.title}>
            <i className={`bi ${serviceIcons[i % serviceIcons.length]}`} aria-hidden="true" />
            <div>
              <h3>{it.title}</h3>
              <p>{it.body}</p>
            </div>
          </div>
        ))}
      </Reveal>

      <Divider />
    </section>
  );
}
