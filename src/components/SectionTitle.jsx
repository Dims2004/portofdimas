import Reveal from "./Reveal";

// Judul dengan kotak tebal (gaya desain). `sub` = kalimat pendek di bawahnya.
export default function SectionTitle({ title, sub }) {
  return (
    <Reveal className="container section-title">
      <h2><span>{title}</span></h2>
      {sub && <p>{sub}</p>}
    </Reveal>
  );
}
