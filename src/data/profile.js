// ============================================================
// DATA PROFIL UTAMA — ubah di sini, otomatis berubah di seluruh situs.
// Path gambar/PDF TANPA garis miring di depan (relatif ke folder public/).
// ============================================================
export const profile = {
  name: "Dimas Febrianto",
  shortName: "Dimas",
  email: "febridimas905@gmail.com",

  // Lokasi (7°30'50.9"S 112°40'44.9"E)
  location: {
    plusCode: "FMPH+8MR",
    address: "Pesawahan, Sidoarjo Regency, East Java",
    lat: -7.514139,
    lng: 112.679139,
  },

  // Dipakai di kartu statistik (angka IPK). Ubah di sini kalau berubah.
  gpa: 3.58,
  cv: "Dimas_Febrianto_resume.pdf",

  // Foto yang tampil di ID card (hero). Ganti ke foto portrait pilihan Anda.
  photo: "dimas1.jpeg",

  // Foto potongan (PNG transparan) untuk halaman pertama desktop & HP — ada di public/
  heroPhoto: "dimas-hero.png",

  // Foto lain (tidak lagi dipakai di tampilan, disimpan untuk slide PDF)
  storyPhotos: ["fotolulus.jpeg", "FOTO1.jpeg", "FOTO2.jpeg", "FOTO3.jpeg","dimas12.jpeg"],

  socials: [
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/dimas-febrianto-38b294342/",
    },
    {
      label: "Instagram",
      href: "https://www.instagram.com/dimsbiant_?igsh=MTdtOWs1c2JqdXFjOA==",
    },
    { label: "GitHub", href: "https://github.com/Dims2004" },
  ],

  tools: ["Python", "JavaScript", "ESP32 / Arduino", "Html/Css", "React"],

  // Teknologi yang dipakai di proyek (diambil dari data/works.js & experience.js)
  projectTech: ["ESP32", "Firebase", "MQTT", "YOLOv8", "MySQL", "PHP", "WordPress", "Bootstrap"],
};