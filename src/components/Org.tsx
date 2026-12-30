"use client";

import { useEffect, useState } from "react";

const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

const boxes = [
  { x: 868, y: 200, img: "a8719acf6cd830d2", n: "Nama Sekretaris, Gelar", j: "Sekretaris", to: "sekretariat" },
  { x: 868, y: 352, img: "2d1d30b394af85e8", n: "Nama Kasubbag, Gelar", j: "Kepala Subbagian Umum dan Kepegawaian", to: "sekretariat" },
];
const heads = [
  { x: 0, img: "59dbcb8cfcb2a3e9", j: "Kepala Bidang Perencanaan, Pengendalian dan Evaluasi Pembangunan Daerah", to: "perencanaan" },
  { x: 318, img: "0182ea25efcab84e", j: "Kepala Bidang Riset dan Inovasi Daerah", to: "riset" },
  { x: 636, img: "7b9bcc60908d739b", j: "Kepala Bidang Infrastruktur dan Pengembangan Wilayah", to: "infrastruktur" },
  { x: 954, img: "f736d39d569d9d0d", j: "Kepala Bidang Perekonomian, Sumber Daya Alam dan Sosial", to: "ekonomi" },
];
// left, top, width, height
const lines = [[623, 100, 2, 790], [370, 251, 500, 2], [1057, 300, 2, 56], [146, 552, 956, 2], [146, 552, 2, 52], [464, 552, 2, 52], [782, 552, 2, 52], [1100, 552, 2, 52]];

export function Chart() {
  return (
    <div className="chart-scroll">
      <div className="chart">
        {lines.map(([left, top, width, height], i) => <i key={i} style={{ left, top, width, height }} />)}
        <div className="box chief" style={{ left: 404, top: 0 }}>
          <img src="/a/3b8c2cc48421cc59.png" alt="" />
          <span><b>H. Muhammad Yanurpan Yani, S.Sos., M.M.</b><small>Kepala Badan</small></span>
        </div>
        <div className="box plain" style={{ left: 90, top: 220 }}>Kelompok Jabatan Fungsional</div>
        {boxes.map((b) => (
          <button key={b.n} className="box side" style={{ left: b.x, top: b.y }} onClick={() => go(b.to)}>
            <img src={`/a/${b.img}.png`} alt="" />
            <span><b>{b.n}</b><small>{b.j}</small></span>
          </button>
        ))}
        {heads.map((h) => (
          <button key={h.to} className="box tall" style={{ left: h.x, top: 600 }} onClick={() => go(h.to)}>
            <img src={`/a/${h.img}.png`} alt="" />
            <span><b>Nama Kabid, Gelar</b><small>{h.j}</small></span>
          </button>
        ))}
        <div className="box plain" style={{ left: 484, top: 884 }}>UPTB</div>
      </div>
    </div>
  );
}

export function Tabs({ items }: { items: { id: string; tab: string }[] }) {
  const [on, setOn] = useState(items[0].id);
  useEffect(() => {
    const spy = () => {
      let current = items[0].id;
      for (const s of items) {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) current = s.id;
      }
      setOn(current);
    };
    spy();
    window.addEventListener("scroll", spy, { passive: true });
    return () => window.removeEventListener("scroll", spy);
  }, [items]);
  return (
    <div className="tabs">
      {items.map((s) => (
        <button key={s.id} className={s.id === on ? "on" : ""} onClick={() => go(s.id)}>{s.tab}</button>
      ))}
    </div>
  );
}
