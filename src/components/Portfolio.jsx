import { useState } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../lib/LanguageContext";
import { withBase } from "../lib/assetPath";
import { toneBackground } from "../lib/tones";
import { works, getWork } from "../data/works";
import Reveal from "./Reveal";
import SectionTitle from "./SectionTitle";
import Lightbox from "./Lightbox";

export default function Portfolio() {
  const { t, lang } = useLanguage();
  const p = t.site.portfolio;
  const items = works.map((w) => getWork(w, lang));

  // Kategori diambil dari tag pertama tiap proyek (urutannya sama di ID & EN)
  const cats = [...new Set(items.map((w) => w.tags[0]))];
  const [cat, setCat] = useState(-1); // -1 = Semua
  const [lb, setLb] = useState(null);

  const visible = items.filter((w) => cat < 0 || cats.indexOf(w.tags[0]) === cat);
  const lbImages = visible
    .filter((w) => w.cover)
    .map((w) => ({ slug: w.slug, src: w.cover, alt: w.title, caption: w.title }));

  // Latar header: cover proyek pertama (seperti foto pegunungan di desain)
  const banner = items.find((w) => w.cover)?.cover;

  return (
    <section id="portfolio" className="portfolio">
      <div
        className="portfolio-head"
        style={banner ? { backgroundImage: `linear-gradient(rgba(10,10,10,.45), rgba(10,10,10,.45)), url("${withBase(banner)}")` } : undefined}
      >
        <SectionTitle title={p.title} />
      </div>

      <div className="portfolio-tabs">
        <ul>
          <li className={cat < 0 ? "active" : ""}><button type="button" onClick={() => setCat(-1)}>{p.all}</button></li>
          {cats.map((c, i) => (
            <li key={c} className={cat === i ? "active" : ""}><button type="button" onClick={() => setCat(i)}>{c}</button></li>
          ))}
        </ul>
      </div>

      <div className="work-grid">
        {visible.map((w) => (
          <Reveal className="work" key={w.slug}>
            {w.cover ? (
              <img
                src={withBase(w.cover)}
                alt={w.title}
                loading="lazy"
                onError={(e) => (e.currentTarget.style.visibility = "hidden")}
              />
            ) : (
              <div className="work-ph" style={{ background: toneBackground(w.tone) }} />
            )}
            <div className="work-info">
              <h3>{w.title}</h3>
              <p>{w.tags.join(" · ")}</p>
              <div className="bar-btns">
                {w.cover && (
                  <button
                    type="button"
                    className="bar-btn"
                    aria-label={`${p.zoom}: ${w.title}`}
                    onClick={() => setLb(lbImages.findIndex((x) => x.slug === w.slug))}
                  >
                    {p.zoomShort}
                  </button>
                )}
                <Link to={`/karya/${w.slug}`} className="bar-btn" aria-label={`${p.detail}: ${w.title}`}>
                  {p.detailShort}
                </Link>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <p className="more">{p.more}</p>
      <Lightbox images={lbImages} index={lb} onClose={() => setLb(null)} onNavigate={setLb} />
    </section>
  );
}
