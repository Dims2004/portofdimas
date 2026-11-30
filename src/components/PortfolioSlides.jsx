import { withBase } from "../lib/assetPath";
import { profile } from "../data/profile";
import { internships, organizations, getItem } from "../data/experience";
import { works, getWork } from "../data/works";
import { certificates, getCertificate } from "../data/certificates";
import { Logo } from "./Header";

// ============================================================
// Slide portofolio ukuran A4 landscape (297 × 210 mm).
// Tidak tampil di layar, hanya muncul saat dicetak / disimpan sebagai PDF.
// Tampilan mengikuti website: abu-abu, hitam, Montserrat & Raleway.
// Gaya ada di print.css (class berawalan "pf-").
// ============================================================

const L = {
  id: {
    portfolio: "Portofolio",
    role: "Peran",
    year: "Tahun",
    gallery: "Galeri",
    code: "Kode di GitHub",
    contactTitle: "Kontak",
    contactSub: "Terbuka untuk kolaborasi dan peluang kerja.",
    emailLabel: "Email",
    locationLabel: "Lokasi",
    openMaps: "Buka di Google Maps",
    thanks: "Terima kasih",
  },
  en: {
    portfolio: "Portfolio",
    role: "Role",
    year: "Year",
    gallery: "Gallery",
    code: "Code on GitHub",
    contactTitle: "Contact",
    contactSub: "Open for collaboration and job opportunities.",
    emailLabel: "Email",
    locationLabel: "Location",
    openMaps: "Open in Google Maps",
    thanks: "Thank you",
  },
};

const chunk = (arr, size) => {
  const out = [];
  for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
  return out;
};

// -7.514139 -> 7°30'50.9"S
const toDms = (v, pos, neg) => {
  const abs = Math.abs(v);
  const d = Math.floor(abs);
  const mFull = (abs - d) * 60;
  const m = Math.floor(mFull);
  const s = ((mFull - m) * 60).toFixed(1);
  return `${d}°${m}'${s}"${v >= 0 ? pos : neg}`;
};

// Garis hias "— ∿∿∿ —" seperti di website
function PfDivider() {
  return (
    <div className="pf-divider" aria-hidden="true">
      <span />
      <svg viewBox="0 0 40 10" width="40" height="10" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M1 8 5 2 8 8 11 2 14 8 17 2 20 8 25 2 28 8 31 2 34 8 38 2" />
      </svg>
      <span />
    </div>
  );
}

function Slide({ title, children, page, total, name, label, inverse = false }) {
  return (
    <section className={`pf-slide ${inverse ? "pf-inv" : ""}`}>
      {title && (
        <header className="pf-head">
          <h2>
            <span>{title}</span>
          </h2>
          <PfDivider />
        </header>
      )}
      <div className="pf-body">{children}</div>
      <footer className="pf-foot">
        <span className="pf-foot-brand">
          <Logo />
          <em>
            {name} · {label}
          </em>
        </span>
        <span>
          {page} / {total}
        </span>
      </footer>
    </section>
  );
}

function Img({ src, alt = "", fit = "cover" }) {
  return (
    <div className="pf-img">
      {src && (
        <img
          src={withBase(src)}
          alt={alt}
          style={{ objectFit: fit }}
          onError={(e) => (e.currentTarget.style.display = "none")}
        />
      )}
    </div>
  );
}

export default function PortfolioSlides({ lang, t }) {
  const l = L[lang];
  const a = t.about;
  const k = t.site.skills;
  const name = profile.name;
  const loc = profile.location;
  const mapsLink = `https://www.google.com/maps/search/?api=1&query=${loc.lat},${loc.lng}`;
  const dms = `${toDms(loc.lat, "N", "S")} ${toDms(loc.lng, "E", "W")}`;

  const projectList = works.map((w) => getWork(w, lang));
  const certList = certificates.map((c) => getCertificate(c, lang));
  const interns = internships.map((i) => getItem(i, lang));
  const orgs = organizations.map((o) => getItem(o, lang));

  // Susun daftar slide dulu supaya nomor halaman otomatis
  const slides = [];

  // 1. Cover (mengikuti hero website: kiri abu-abu, kanan hitam miring)
  slides.push({
    cover: true,
    render: () => (
      <section className="pf-slide pf-cover">
        <div className="pf-cover-top">
          <div className="pf-cover-dark" />
          <img className="pf-cover-photo" src={withBase(profile.heroPhoto)} alt={name} />
          <div className="pf-cover-brand">
            <Logo />
          </div>
          <span className="pf-cover-label">{l.portfolio}</span>
          <div className="pf-cover-left">
            <p className="pf-hi">{t.hero.greeting}</p>
            <h1>{name}</h1>
            <p className="pf-cover-tags">{t.hero.tags.join(" / ")}</p>
          </div>
        </div>
        <div className="pf-band">
          <h2>{t.hero.badgeMeta}</h2>
          <p>{t.hero.body}</p>
          <a className="pf-mail" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
        </div>
      </section>
    ),
  });

  // 2. Tentang
  slides.push({
    title: a.title,
    render: () => (
      <div className="pf-cols pf-tight">
        <div>
          <p className="pf-p">{a.p1}</p>
          <p className="pf-p">{a.p2}</p>
          <div className="pf-card">
            <h3>{a.eduTitle}</h3>
            <p className="pf-strong">
              {a.eduDegree} — {a.eduSchool}
            </p>
            <p className="pf-muted">
              {a.eduPeriod} · {a.eduGpa}
            </p>
            <p className="pf-muted">{a.eduFocus}</p>
          </div>
        </div>
        <div>
          <h3 className="pf-sub">{a.skillsTitle}</h3>
          <div className="pf-grid2">
            {a.services.map((s) => (
              <div className="pf-card" key={s.title}>
                <h4>{s.title}</h4>
                <p className="pf-small">{s.body}</p>
              </div>
            ))}
          </div>
          <div className="pf-card">
            <h3>{a.standTitle}</h3>
            <p className="pf-small">{a.standP1}</p>
            <p className="pf-small">{a.standP2}</p>
          </div>
        </div>
      </div>
    ),
  });

  // 3. Keahlian (sama seperti section Skills di website)
  slides.push({
    title: k.title,
    render: () => (
      <div className="pf-skills">
        <h3 className="pf-sub">{k.now}:</h3>
        <div className="pf-chips pf-chips-lg">
          {profile.tools.map((x) => (
            <span key={x}>{x}</span>
          ))}
        </div>
        <h3 className="pf-sub">{k.tech}:</h3>
        <div className="pf-chips pf-chips-lg">
          {profile.projectTech.map((x) => (
            <span key={x}>{x}</span>
          ))}
        </div>
      </div>
    ),
  });

  // 4. Magang
  slides.push({
    title: t.experience.title,
    render: () => (
      <div className="pf-grid2 pf-grow">
        {interns.map((i) => (
          <div className="pf-card pf-tall" key={i.slug}>
            <span className="pf-chip">{i.chip}</span>
            <h4 className="pf-big">{i.role}</h4>
            <p className="pf-strong">{i.org}</p>
            {i.period && <p className="pf-muted">{i.period}</p>}
            <p className="pf-p">{i.summary}</p>
          </div>
        ))}
      </div>
    ),
  });

  // 5. Organisasi
  slides.push({
    title: t.organization.title,
    render: () => (
      <div className="pf-grid2 pf-grow">
        {orgs.map((o) => (
          <div className="pf-card pf-tall" key={o.slug}>
            <span className="pf-chip">{o.period}</span>
            <h4 className="pf-big">{o.title}</h4>
            <p className="pf-strong">{o.org}</p>
            <ul className="pf-list">
              {o.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
            {o.tags && (
              <div className="pf-chips">
                {o.tags.map((x) => (
                  <span key={x}>{x}</span>
                ))}
              </div>
            )}
            {o.thumbs?.[0] && (
              <div className="pf-thumb">
                <Img src={o.thumbs[0].image} fit="contain" />
              </div>
            )}
          </div>
        ))}
      </div>
    ),
  });

  // Proyek (1 slide info + 1 slide galeri bila ada)
  projectList.forEach((w) => {
    slides.push({
      title: w.title,
      render: () => (
        <div className="pf-project">
          <div className="pf-project-img">
            <Img src={w.cover} />
          </div>
          <div>
            <div className="pf-chips">
              {w.tags.map((x) => (
                <span key={x}>{x}</span>
              ))}
            </div>
            <p className="pf-meta">
              <b>{l.role}:</b> {w.role} &nbsp;·&nbsp; <b>{l.year}:</b> {w.year}
            </p>
            <p className="pf-strong">{w.summary}</p>
            {w.description.split("\n\n").map((para, i) => (
              <p className="pf-small" key={i}>
                {para}
              </p>
            ))}
            {w.link && (
              <p className="pf-meta">
                {l.code}: <a href={w.link}>{w.link}</a>
              </p>
            )}
          </div>
        </div>
      ),
    });

    if (w.galleryImages?.length) {
      slides.push({
        title: `${w.title} — ${l.gallery}`,
        render: () => (
          <div
            className="pf-gallery"
            style={{ gridTemplateColumns: `repeat(${w.galleryImages.length > 4 ? 3 : w.galleryImages.length > 2 ? 2 : w.galleryImages.length}, 1fr)` }}
          >
            {w.galleryImages.map((img, i) => (
              <figure key={img}>
                <Img src={img} fit="contain" />
                <figcaption>{w.gallery?.[i] || ""}</figcaption>
              </figure>
            ))}
          </div>
        ),
      });
    }
  });

  // Sertifikat (6 per slide)
  chunk(certList, 6).forEach((group, idx, all) => {
    slides.push({
      title: `${t.certificates.title}${all.length > 1 ? ` (${idx + 1}/${all.length})` : ""}`,
      render: () => (
        <div className="pf-certs">
          {group.map((c) => (
            <figure key={c.slug}>
              <Img src={c.image} fit="contain" />
              <figcaption>
                <b>{c.title}</b>
                <span>
                  {c.issuer} · {c.year}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      ),
    });
  });

  // Kontak (gelap, seperti pita di website) + lokasi
  slides.push({
    title: l.contactTitle,
    inverse: true,
    render: () => (
      <div className="pf-contact">
        <p className="pf-lead">{l.contactSub}</p>
        <div className="pf-contact-cols">
          <div>
            <h3 className="pf-sub">{l.emailLabel}</h3>
            <a className="pf-mail pf-mail-big" href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}&su=${encodeURIComponent(t.footer.mailSubject)}`}>
              {profile.email}
            </a>
            <div className="pf-socials">
              {profile.socials.map((s) => (
                <div key={s.label}>
                  <b>{s.label}</b>
                  <a href={s.href}>{s.href.split("?")[0]}</a>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h3 className="pf-sub">{l.locationLabel}</h3>
            <p className="pf-loc-addr">{loc.address}</p>
            <p className="pf-loc-meta">{loc.plusCode}</p>
            <p className="pf-loc-meta">{dms}</p>
            <a className="pf-loc-link" href={mapsLink}>
              {l.openMaps}
            </a>
          </div>
        </div>
        <p className="pf-thanks">{l.thanks}</p>
      </div>
    ),
  });

  const total = slides.length;

  return (
    <div id="portfolio-print" aria-hidden="true">
      {slides.map((s, i) =>
        s.cover ? (
          <div key={i}>{s.render()}</div>
        ) : (
          <Slide
            key={i}
            title={s.title}
            page={i + 1}
            total={total}
            name={name}
            label={l.portfolio}
            inverse={s.inverse}
          >
            {s.render()}
          </Slide>
        )
      )}
    </div>
  );
}