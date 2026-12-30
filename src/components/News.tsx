"use client";

import Link from "next/link";
import { useLayoutEffect, useRef, useState, type PointerEvent } from "react";

export function useSwipe(go: (d: number) => void) {
  const x = useRef<number | null>(null);
  const moved = useRef(false);
  return {
    onPointerDown: (e: PointerEvent) => { x.current = e.clientX; moved.current = false; },
    onPointerUp: (e: PointerEvent) => {
      if (x.current === null) return;
      const d = e.clientX - x.current;
      x.current = null;
      if (Math.abs(d) > 40) { moved.current = true; go(d < 0 ? 1 : -1); }
    },
    onClickCapture: (e: { preventDefault(): void }) => { if (moved.current) e.preventDefault(); },
    onDragStart: (e: { preventDefault(): void }) => e.preventDefault(),
  };
}

const filters = ["Semua", "Riset dan Inovasi Daerah", "Perencanaan dan Evaluasi", "Infrastruktur dan Wilayah", "Perekonomian, SDA dan Sosial"];

export function Filter() {
  const [on, setOn] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const [pill, setPill] = useState({ left: 6, top: 6, width: 97 });
  useLayoutEffect(() => {
    const move = () => {
      const b = refs.current[on];
      if (b) setPill({ left: b.offsetLeft, top: b.offsetTop, width: b.offsetWidth });
    };
    move();
    document.fonts.ready.then(move);
    window.addEventListener("resize", move);
    return () => window.removeEventListener("resize", move);
  }, [on]);
  return (
    <div className="filter">
      <span className="filter-pill" style={pill} />
      {filters.map((f, i) => (
        <button key={f} ref={(el) => { refs.current[i] = el; }} className={i === on ? "on" : ""} onClick={() => setOn(i)}>{f}</button>
      ))}
    </div>
  );
}

const highlights = [
  { img: "120e37d181ed6d81", bidang: "Bidang Perekonomian, SDA dan Sosial", judul: "Kegiatan Sidak Pasar di Kota Palembang", isi: "Tim Bapperida Kota Palembang meninjau beberapa pasar tradisional untuk melihat langsung kondisi sarana, kebersihan, dan kegiatan jual beli.", tgl: "1 Oktober 2024" },
  { img: "705fb3f9422a48f2", bidang: "Bidang Infrastruktur dan Pengembangan Wilayah", judul: "Local Dialogue Pembelajaran Praktik Baik Pengelolaan Air Limbah Perkotaan", isi: "Berbagi praktik baik pengelolaan air limbah perkotaan antara Palembang dan DKI Jakarta.", tgl: "4 November 2025" },
  { img: "5a3ad2e589c9f360", bidang: "Bidang Perencanaan, Pengendalian dan Evaluasi", judul: "Rapat Pembahasan Kegiatan Prioritas Pembangunan Daerah Tahun 2026", isi: "Pembahasan Keputusan Wali Kota tentang kegiatan prioritas pembangunan daerah tahun 2026.", tgl: "31 Oktober 2025" },
];

export function Highlight() {
  const [i, setI] = useState(0);
  const go = (d: number) => setI((v) => (v + d + highlights.length) % highlights.length);
  const swipe = useSwipe(go);
  const h = highlights[i];
  return (
    <div className="highlight">
      <Link href="/berita/detail" className="highlight-frame" {...swipe}>
        <span className="rail" style={{ transform: `translateX(-${i * 100}%)` }}>
          {highlights.map((s) => <img key={s.img} src={`/a/${s.img}.png`} alt={s.judul} />)}
        </span>
      </Link>
      <div className="highlight-side">
        <Link href="/berita/detail" key={i} className="highlight-text">
          <em>{h.bidang}</em>
          <strong>{h.judul}</strong>
          <p>{h.isi}</p>
          <small>{h.tgl}</small>
        </Link>
        <div className="highlight-ctrl">
          <div className="dots">{highlights.map((s, n) => <i key={s.img} className={n === i ? "on" : ""} />)}</div>
          <div className="arrows">
            <button aria-label="Sebelumnya" onClick={() => go(-1)}><img src="/a/bad8a5f0438f15a4.svg" alt="" /></button>
            <button aria-label="Berikutnya" onClick={() => go(1)}><img src="/a/ec5712518c36f11d.svg" alt="" /></button>
          </div>
        </div>
      </div>
    </div>
  );
}

const RI = "Bidang Riset dan Inovasi Daerah";
const IW = "Bidang Infrastruktur dan Pengembangan Wilayah";
const all = [
  [RI, "Palembang Raih Kota Terinovatif IGA Awards Tahun 2026", "9 Desember 2026"],
  [IW, "Pemantauan, Evaluasi dan Pelaporan (PEP) Data Emisi pada Aplikasi AKSARA dan Pembahasan Pemutakhiran Draft SK Pokja Perencanaan Pembangunan Rendah Karbon (PPRK) dan Pembangunan Berketahanan Iklim (PBI) Kota Palembang", "19 Oktober 2026"],
  ["Bidang Perencanaan, Pengendalian dan Evaluasi", "Perkuat Penyelenggaraan Satu Data Indonesia, Bapperida Kota Palembang Gelar Rapat Teknis Pembahasan Rancangan Daftar Data SDI Tahun 2026–2027", "9 Oktober 2026"],
  [IW, "Sosialisasi Geoportal 5.1 dan Forum Koordinasi Kerja Produsen data dan Walidata", "7 Oktober 2026"],
  [RI, "Tingkatkan Transparansi Keuangan, Bapperida Kota Palembang Gelar Sosialisasi dan Bimtek Penginputan IPKD", "3 September 2026"],
  [RI, "Perkuat Riset dan Inovasi Daerah, Pemkot Palembang dan BRIN Gelar Pembahasan Awal Nota Kesepakatan via Zoom Meeting", "6 Agustus 2026"],
  [RI, "Dorong Perlindungan Inovasi Daerah, Bapperida Kota Palembang dan Kanwil Kemenkum Sumsel Fasilitasi Pendaftaran HKI bagi Perangkat Daerah, Sekolah, dan Puskesmas", "5 Agustus 2026"],
  [IW, "Bimbingan Teknis Perhitungan Penurunan Emisi Gas Rumah Kaca (GRK) menggunakan Aplikasi AKSARA", "20 Juli 2026"],
  ["Bidang Litbang", "Bapperida Kota Palembang Genjot Daya Saing UMKM Melalui Sosialisasi Standarisasi Produk Pengalengan Hari ke-2", "16 Juli 2026"],
];

export function AllNews() {
  const [q, setQ] = useState("");
  const list = all.filter((a) => a[1].toLowerCase().includes(q.trim().toLowerCase()));
  return (
    <>
      <div className="list-head">
        <h2 className="h44">Semua berita</h2>
        <label className="search">
          <img src="/a/3d89fc7abc6467af.svg" alt="" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Cari judul berita" />
        </label>
      </div>
      <div className="text-grid">
        {list.map(([bidang, judul, tgl]) => (
          <Link href="/berita/detail" key={judul} className="text-news">
            <em>{bidang}</em><b>{judul}</b><small>{tgl}</small>
          </Link>
        ))}
        {!list.length && <p className="lead">Tidak ada berita yang cocok.</p>}
      </div>
      <div className="pages">
        <span className="off">Sebelumnya</span>
        {["1", "2", "3", "4", "5", "…", "7"].map((p) => <span key={p} className={p === "1" ? "on" : ""}>{p}</span>)}
        <span>Selanjutnya</span>
      </div>
    </>
  );
}

const photos = [
  ["977c1ec52f6fb008", "Pasar 16 Ilir di tepian Sungai Musi."],
  ["120e37d181ed6d81", "Petugas berbincang dengan pedagang sayur."],
  ["90c6956c28dd6363", "Lapak ikan segar di area pasar."],
  ["01c8e7aeeae11465", "Suasana lapak di bagian dalam pasar."],
];

export function Gallery() {
  const [i, setI] = useState(0);
  const go = (d: number) => setI((v) => Math.min(photos.length - 1, Math.max(0, v + d)));
  const swipe = useSwipe(go);
  return (
    <div className="gallery">
      <div className="stage" {...swipe}>
        <div className="rail" style={{ transform: `translateX(-${i * 100}%)` }}>
          {photos.map(([p, t]) => <img key={p} src={`/a/${p}.png`} alt={t} />)}
        </div>
        <button className="stage-btn prev" disabled={i === 0} aria-label="Sebelumnya" onClick={() => go(-1)}><img src="/a/4377c1c2f36ce84b.svg" alt="" /></button>
        <button className="stage-btn next" disabled={i === photos.length - 1} aria-label="Berikutnya" onClick={() => go(1)}><img src="/a/4bb8de5225edacc5.svg" alt="" /></button>
        <span className="count">{i + 1} / {photos.length}</span>
      </div>
      <small aria-live="polite">{photos[i][1]}</small>
      <div className="thumbs">
        {photos.map(([p], n) => (
          <button key={p} className={n === i ? "on" : ""} aria-label={`Foto ${n + 1}`} onClick={() => setI(n)}>
            <img src={`/a/${p}.png`} alt="" />
          </button>
        ))}
      </div>
    </div>
  );
}
