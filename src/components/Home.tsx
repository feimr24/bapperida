"use client";

import Link from "next/link";
import { useRef, useState, type CSSProperties } from "react";

const slides = ["6dc60b5a09d3918d", "120e37d181ed6d81", "977c1ec52f6fb008"];

export function Hero() {
  const [i, setI] = useState(0);
  const go = (d: number) => setI((v) => (v + d + slides.length) % slides.length);
  return (
    <section className="hero">
      <div className="hero-rail" style={{ transform: `translateX(-${i * 100}%)` }}>
        {slides.map((s, n) => (
          <div key={s} className={n === 0 ? "hero-slide first" : "hero-slide"}>
            <img src={`/a/${s}.png`} alt="" />
          </div>
        ))}
      </div>
      <div className="hero-shade" />
      <div className="wrap hero-in">
        <div className="hero-text">
          <h1>Selamat Datang di Bapperida Kota Palembang</h1>
          <p>Badan Perencanaan Pembangunan, Riset dan Inovasi Daerah. Bersama wujudkan visi Palembang Berdaya, Palembang Sejahtera, yang berkelanjutan!</p>
          <Link href="/struktur-organisasi" className="btn btn-white">Kenali Bapperida</Link>
          <small>Ada usulan untuk lingkungan Anda? <u>Sampaikan lewat RASAN</u></small>
        </div>
        <div className="hero-ctrl">
          <button aria-label="Sebelumnya" onClick={() => go(-1)}><img src="/a/405c0a881dac08b0.svg" alt="" /></button>
          <span>{i + 1}/{slides.length}</span>
          <button aria-label="Berikutnya" onClick={() => go(1)}><img src="/a/60b13100b9378fc2.svg" alt="" /></button>
        </div>
      </div>
    </section>
  );
}

const sites = [
  { name: "ASIK", tint: "#e6eee6", desc: "Aplikasi Sistem Informasi Kelitbangan", logo: ["91436e5d3c7badac", "105e9e3d10e3302c"], inset: "10.4%" },
  { name: "Geoportal", tint: "#e2ecf2", desc: "Data dan peta geospasial Kota Palembang", logo: ["e8ed05b0bcd35669", "48e52028b76e9619"], inset: "10.4%" },
  { name: "RASAN", tint: "#e5eaf4", desc: "Ruang Aspirasi, Sinergi, dan Akuntabilitas Perencanaan", logo: ["18830327959dc2f1"], inset: "0%" },
  { name: "SDGs", tint: "#f3eee3", desc: "Tujuan Pembangunan Berkelanjutan", logo: ["23e71f160365bcfa"], inset: "0%" },
  { name: "Satu Data", tint: "#f5e8e6", desc: "Portal Satu Data Indonesia Kota Palembang", logo: ["e18f2648ca0ea255"], inset: "13%" },
];

export function Sites() {
  const [on, setOn] = useState(0);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const pick = (n: number, delay = 0) => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOn(n), delay);
  };
  return (
    <div className="sites">
      {sites.map((s, n) => (
        <div
          key={s.name}
          className={n === on ? "site on" : "site"}
          tabIndex={0}
          style={{ "--tint": s.tint } as CSSProperties}
          onMouseEnter={() => pick(n, 80)}
          onMouseLeave={() => clearTimeout(timer.current)}
          onFocus={() => pick(n)}
          onClick={() => pick(n)}
        >
          <img className="site-open" src="/a/f76745f1134aa14c.svg" alt="" />
          <div className="site-detail">
            <h3>{s.name}</h3>
            <p>{s.desc}</p>
            <span className="btn btn-dark">Kunjungi Website</span>
          </div>
          <div className="site-logo">
            {s.logo.map((l) => (
              <img key={l} src={`/a/${l}.svg`} alt="" style={{ left: s.inset, width: `calc(100% - 2 * ${s.inset})` }} />
            ))}
          </div>
          <span className="site-name">{s.name}</span>
        </div>
      ))}
    </div>
  );
}

export function Video() {
  const [play, setPlay] = useState(false);
  return (
    <button className={play ? "video playing" : "video"} onClick={() => setPlay(!play)} aria-label={play ? "Jeda video" : "Putar video"}>
      <img className="video-poster" src="/a/120e37d181ed6d81.png" alt="" />
      <span className="video-dim" />
      <span className="glass video-card">
        <i><img src="/a/527bcbdc09351368.png" alt="" /></i>
        <span><b>Mengenal RASAN: Cara Warga Kota Palembang Sampaikan Usulan</b><small>Bapperida Kota Palembang</small></span>
      </span>
      <span className="glass video-rasan">
        <img src="/a/ff53a64463b20d11.svg" alt="" />
        <span><b>Ada usulan untuk lingkungan Anda?</b><small>Sampaikan langsung dari HP lewat RASAN</small></span>
      </span>
      <span className="video-play"><img src="/a/047535c065cae372.svg" alt="" /></span>
      <span className="video-bar"><img src="/a/6dec5a31ef8811b8.svg" alt="" /><span><i /></span></span>
    </button>
  );
}
