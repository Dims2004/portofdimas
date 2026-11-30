import { useLanguage } from "../lib/LanguageContext";
import { profile } from "../data/profile";
import Reveal from "./Reveal";
import SectionTitle from "./SectionTitle";
import Divider from "./Divider";

export default function Contact() {
  const { t } = useLanguage();
  const c = t.site.contact;
  const { lat, lng, plusCode, address } = profile.location;

  // Langsung membuka layar tulis Gmail dengan penerima & subjek terisi
  const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}&su=${encodeURIComponent(t.footer.mailSubject)}`;
  const mapsLink = `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;
  const mapsEmbed = `https://maps.google.com/maps?q=${lat},${lng}&z=16&output=embed`;

  return (
    <section id="contact" className="contact section">
      <SectionTitle title={c.title} sub={c.sub} />
      <Reveal className="container contact-in" delay={100}>
        <Divider />

        <div className="contact-mail">
          <a href={gmail} target="_blank" rel="noopener noreferrer" className="bar-btn dark">
            <i className="bi bi-envelope-fill" /> {c.gmailBtn}
          </a>
          <p>{profile.email}</p>
        </div>

        <div className="contact-map">
          <h3>{c.locationTitle}</h3>
          <p className="addr">
            <i className="bi bi-geo-alt-fill" /> {address}
            <small>{plusCode}</small>
          </p>
          <div className="map-frame">
            <iframe title={c.locationTitle} src={mapsEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
          </div>
          <a href={mapsLink} target="_blank" rel="noopener noreferrer" className="bar-btn dark">{c.openMaps}</a>
        </div>
      </Reveal>
    </section>
  );
}