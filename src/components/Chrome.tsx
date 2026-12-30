"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";

type Tile = { title: string; desc: string; href?: string; icon?: string; logo?: string[]; inset?: string };
type Panel = { cols: Tile[]; side?: { label: string; title: string; note?: string } };
type Item = { label: string; href?: string; panel?: Panel; active?: (p: string) => boolean };

const menu: Item[] = [
  { label: "Beranda", href: "/", active: (p) => p === "/" },
  {
    label: "Tentang Kami",
    active: (p) => p.startsWith("/struktur"),
    panel: {
      cols: [
        { title: "Profil", desc: "Visi dan misi Bapperida Kota Palembang", icon: "d3aaa46607c5d73d" },
        { title: "Struktur Organisasi", desc: "Pejabat dan pegawai di setiap bidang", icon: "f8ff1bb33d53b1e8", href: "/struktur-organisasi" },
      ],
      side: { label: "Visi", title: "“Palembang Berdaya, Palembang Sejahtera, dengan Perencanaan yang Berkelanjutan”" },
    },
  },
  {
    label: "Data dan Publikasi",
    panel: {
      cols: [
        { title: "Data", desc: "Peta dan informasi geospasial Kota Palembang", icon: "a7660c5fe7b6bb42" },
        { title: "Publikasi", desc: "Dokumen dan publikasi resmi Kota Palembang", icon: "5fccca783056fed8" },
      ],
      side: { label: "Dokumen terbaru", title: "RPJPD 2005–2025", note: "Diunggah 13 November 2025" },
    },
  },
  { label: "Forum TJSL" },
  { label: "Galeri" },
  { label: "Berita", href: "/berita", active: (p) => p.startsWith("/berita") },
  {
    label: "Aplikasi",
    panel: {
      cols: [
        { title: "ASIK", desc: "Sistem Informasi Kelitbangan", logo: ["d84626b9311ed671", "b17af224de3d6292"], inset: "10.4%" },
        { title: "Geoportal", desc: "Data dan peta geospasial", logo: ["d84626b9311ed671", "b17af224de3d6292"], inset: "10.4%" },
        { title: "RASAN", desc: "Aspirasi dan usulan warga", logo: ["7a906864d9919a86"], inset: "0%" },
        { title: "SDGs", desc: "Tujuan Pembangunan Berkelanjutan", logo: ["00b09444515210b0"], inset: "0%" },
        { title: "Satu Data", desc: "Portal data Kota Palembang", logo: ["6bd79f92c80257bb"], inset: "13%" },
      ],
    },
  },
];

function MenuTile({ t }: { t: Tile }) {
  const body = (
    <>
      {t.icon && <span className="tile-icon"><img src={`/a/${t.icon}.svg`} alt="" /></span>}
      {t.logo && (
        <span className="tile-logo">
          {t.logo.map((l) => <img key={l} src={`/a/${l}.svg`} alt="" style={{ left: t.inset, width: `calc(100% - 2 * ${t.inset})` }} />)}
        </span>
      )}
      <span className="tile-arrow">
        <img src="/a/eefe038ae4765986.svg" alt="" />
        <img src="/a/2ac04979db9241ae.svg" alt="" />
      </span>
      <span className="tile-text"><b>{t.title}</b><small>{t.desc}</small></span>
    </>
  );
  return t.href ? <Link href={t.href} className="tile">{body}</Link> : <div className="tile">{body}</div>;
}

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [on, setOn] = useState<string | null>(null);
  const [pill, setPill] = useState<{ left: number; width: number } | null>(null);
  const nav = useRef<HTMLElement>(null);
  const items = useRef<Record<string, HTMLElement | null>>({});
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const current = on ?? menu.find((m) => m.active?.(path))?.label;
  const expanded = !!menu.find((m) => m.label === on)?.panel;

  const close = () => { clearTimeout(timer.current); setOn(null); };
  const enter = (label: string) => {
    clearTimeout(timer.current);
    if (window.matchMedia("(min-width: 1241px)").matches) timer.current = setTimeout(() => setOn(label), 50);
  };
  const click = (label: string) => {
    clearTimeout(timer.current);
    const compact = window.matchMedia("(max-width: 1240px)").matches;
    setOn((v) => (compact && v === label ? null : label));
  };

  useEffect(() => { setOpen(false); close(); }, [path]);

  useEffect(() => {
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") { close(); setOpen(false); } };
    const down = (e: PointerEvent) => { if (!nav.current?.contains(e.target as Node)) close(); };
    document.addEventListener("keydown", key);
    document.addEventListener("pointerdown", down);
    return () => { document.removeEventListener("keydown", key); document.removeEventListener("pointerdown", down); };
  }, []);

  useLayoutEffect(() => {
    const move = () => {
      const b = current ? items.current[current] : null;
      const n = nav.current;
      if (!b || !n || !b.offsetWidth) return setPill(null);
      setPill({ left: b.getBoundingClientRect().left - n.getBoundingClientRect().left - n.clientLeft, width: b.offsetWidth });
    };
    move();
    document.fonts.ready.then(move);
    window.addEventListener("resize", move);
    return () => window.removeEventListener("resize", move);
  }, [current]);

  return (
    <>
      <div className="topbar">
        <div className="topbar-in">
          <span><img src="/a/b9883ac025388a94.svg" alt="" />bappedapalembang@yahoo.co.id</span>
          <span><img src="/a/fe80b9e57044de2d.svg" alt="" />(0711) 353522</span>
          <div className="topbar-social">
            <img src="/a/54397833cc8e20f4.svg" alt="Facebook" />
            <img src="/a/9b330198a4d85f19.svg" alt="Instagram" />
            <img src="/a/5fdea3acfdf586fb.svg" alt="YouTube" />
          </div>
        </div>
      </div>

      <div className="navwrap">
        <nav
          ref={nav}
          className={["nav", open && "open", expanded && "expanded", pill && "ready"].filter(Boolean).join(" ")}
          onMouseLeave={() => { if (window.matchMedia("(min-width: 1241px)").matches) close(); }}
          onBlur={(e) => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) close(); }}
        >
          <Link href="/" className="brand">
            <span className="brand-crest"><img src="/a/527bcbdc09351368.png" alt="" /></span>
            <span className="brand-text"><b>Bapperida</b><small>Kota Palembang</small></span>
            <img className="brand-akhlak" src="/a/0cc874c43c2a862a.png" alt="BerAKHLAK" />
          </Link>
          <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
            <span /><span /><span />
          </button>
          {pill && <span className="nav-pill" style={pill} />}
          <ul>
            {menu.map((m) => {
              const isOpen = !!m.panel && on === m.label;
              const props = {
                className: current === m.label ? "nav-item on" : "nav-item",
                ref: (el: HTMLElement | null) => { items.current[m.label] = el; },
                onMouseEnter: () => enter(m.label),
              };
              return (
                <li key={m.label}>
                  {m.href ? (
                    <Link {...props} href={m.href}>{m.label}</Link>
                  ) : m.panel ? (
                    <button {...props} type="button" aria-expanded={isOpen} onClick={() => click(m.label)}>
                      {m.label}
                      <img src={`/a/${isOpen ? "15e57a15b241a4e2" : "59cbd4df4f40fda1"}.svg`} alt="" />
                    </button>
                  ) : (
                    <span {...props}>{m.label}</span>
                  )}
                  {m.panel && (
                    <div className={`mega${isOpen ? " show" : ""}${m.panel.side ? "" : " apps"}`}>
                      {m.panel.cols.map((t) => <MenuTile key={t.title} t={t} />)}
                      {m.panel.side && (
                        <div className="tile-side">
                          <span className="songket" />
                          <small>{m.panel.side.label}</small>
                          <span>
                            <b>{m.panel.side.title}</b>
                            {m.panel.side.note && <small>{m.panel.side.note}</small>}
                          </span>
                        </div>
                      )}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </>
  );
}

export function Footer() {
  return (
    <div className="sheet-bg-white">
      <footer className="footer">
        <div className="footer-pita" />
        <div className="footer-pola" />
        <div className="wrap footer-in">
          <div className="footer-logo">
            <img className="footer-crest" src="/a/94c29568f703cfa7.png" alt="" />
            <span className="brand-text light"><b>Bapperida</b><small>Kota Palembang</small></span>
            <img className="footer-akhlak" src="/a/afbb0bfa92594cff.png" alt="BerAKHLAK" />
          </div>
          <div className="footer-cols">
            <div>
              <h4>Scan QR di bawah</h4>
              <div className="qr">
                {["Sistem Pendaftaran Kunjungan Online", "Survey Kepuasan"].map((t) => (
                  <figure key={t}>
                    <img src="/a/6f76bcc2d95aa4c0.png" alt={`QR ${t}`} />
                    <figcaption>{t}</figcaption>
                  </figure>
                ))}
              </div>
            </div>
            <div className="footer-office">
              <div><h4>Kantor Bapperida Kota Palembang</h4><p>Jalan Merdeka nomor 74 Provinsi Sumatera Selatan</p></div>
              <div className="row40">
                <div><h4>Telepon</h4><p>(0711) 353522</p></div>
                <div><h4>Fax</h4><p>(0711) 367486</p></div>
              </div>
              <div><h4>Email</h4><p>bappedapalembang@yahoo.co.id</p></div>
            </div>
            <div className="footer-stat">
              <div>
                <h4>Jumlah Kunjungan Website</h4>
                <p><span>Hari ini</span>: 80 Kunjungan</p>
                <p><span>Keseluruhan</span>: 8000 Kunjungan</p>
              </div>
              <div>
                <h4>Follow Kami</h4>
                <div className="follow">
                  <img src="/a/05ae3ced08b6ed31.svg" alt="Facebook" />
                  <i><img src="/a/39f48d663ee8c390.svg" alt="Instagram" /></i>
                  <img src="/a/10e8615444545833.svg" alt="YouTube" />
                  <img src="/a/7ec6a4cbd3698004.svg" alt="TikTok" />
                </div>
              </div>
            </div>
          </div>
          <hr />
          <p className="copy">Copyright © Dinas Komunikasi dan Informatika KOTA PALEMBANG</p>
        </div>
      </footer>
    </div>
  );
}
