import { useEffect, useRef, useState } from "react";
import { withBase } from "../lib/assetPath";
import { songs } from "../data/music";

const fmt = (s) => {
  if (!isFinite(s) || s < 0) return "0:00";
  const m = Math.floor(s / 60);
  return `${m}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
};

export default function DynamicIsland() {
  const rootRef = useRef(null);
  const audioRef = useRef(null);
  const resume = useRef(false);
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [open, setOpen] = useState(false);
  const [time, setTime] = useState(0);
  const [dur, setDur] = useState(0);
  const [err, setErr] = useState(false);
  const song = songs[i];
  const progress = dur ? (time / dur) * 100 : 0;

  // ganti lagu -> muat ulang, putar kalau sebelumnya sedang diputar
  useEffect(() => {
    const a = audioRef.current;
    if (!a) return;
    a.load();
    setTime(0);
    setDur(0);
    if (resume.current) a.play().catch(() => setErr(true));
  }, [i]);

  // Tutup kartu saat klik/tap di luar, atau tekan Escape
  useEffect(() => {
    if (!open) return;
    const onDown = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const toggle = () => {
    const a = audioRef.current;
    if (!a) return;
    setErr(false);
    if (a.paused) a.play().catch(() => setErr(true));
    else a.pause();
  };

  const go = (n) => {
    resume.current = playing || resume.current;
    setErr(false);
    setI((n + songs.length) % songs.length);
  };

  const seek = (e) => {
    const a = audioRef.current;
    if (!a || !a.duration) return;
    a.currentTime = (Number(e.target.value) / 100) * a.duration;
  };

  return (
    <div ref={rootRef} className={`island ${open ? "open" : ""} ${playing ? "playing" : ""}`}>
      <audio
        ref={audioRef}
        src={withBase(song.file)}
        preload="none"
        onPlay={() => { resume.current = true; setPlaying(true); }}
        onPause={() => { resume.current = false; setPlaying(false); }}
        onLoadedMetadata={(e) => setDur(e.currentTarget.duration)}
        onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
        onEnded={() => { resume.current = true; go(i + 1); }}
        onError={() => setErr(true)}
      />

      {/* Mode kecil (tertutup) */}
      <button type="button" className="island-main" aria-expanded={open} aria-label="Pemutar musik" onClick={() => setOpen((v) => !v)}>
        <span className="eq" aria-hidden="true"><i /><i /><i /><i /></span>
        <span className="island-title">{song.title}</span>
      </button>

      {/* Mode besar (terbuka) */}
      <div className="island-panel">
        <div className="island-inner">
          
          <div className="mac-top">
            <div className="mac-cover">
              {song.cover ? <img src={withBase(song.cover)} alt="" /> : <i className="bi bi-music-note-beamed" />}
            </div>
            <div className="mac-meta">
              <strong>{song.title}</strong>
              <span>{err ? "File musik belum ditemukan" : song.artist}</span>
            </div>
            <span className="eq mac-wave" aria-hidden="true"><i /><i /><i /><i /></span>
          </div>

          <div className="mac-seek">
            <small>{fmt(time)}</small>
            <div className="mac-seek-bar">
              <input type="range" min="0" max="100" step="0.1" value={progress} onChange={seek} aria-label="Posisi lagu" style={{ "--p": `${progress}%` }} />
            </div>
            <small>-{fmt(dur - time)}</small>
          </div>

          <div className="mac-ctrl">
            <button type="button" className="mac-side-btn" aria-label="Suka"><i className="bi bi-star" /></button>
            <button type="button" onClick={() => go(i - 1)} aria-label="Lagu sebelumnya"><i className="bi bi-rewind-fill" /></button>
            <button type="button" className="mac-play" onClick={toggle} aria-label={playing ? "Jeda" : "Putar"}>
              <i className={`bi ${playing ? "bi-pause-fill" : "bi-play-fill"}`} />
            </button>
            <button type="button" onClick={() => go(i + 1)} aria-label="Lagu berikutnya"><i className="bi bi-fast-forward-fill" /></button>
            <button type="button" className="mac-side-btn" aria-label="Perangkat"><i className="bi bi-laptop" /></button>
          </div>

        </div>
      </div>
    </div>
  );
}