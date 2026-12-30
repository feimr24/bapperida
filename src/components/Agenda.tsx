"use client";

import Link from "next/link";
import { useState } from "react";
import { agenda, type AgendaItem } from "./agenda-data";
import { useSwipe } from "./News";

const MONTHS = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
const DAYS = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];

const key = (y: number, m: number, d: number) => `${y}-${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
const long = (y: number, m: number, d: number) => `${DAYS[new Date(y, m, d).getDay()]}, ${d} ${MONTHS[m]} ${y}`;

type Day = { y: number; m: number; d: number };

function Card({ item, day, hidden }: { item: AgendaItem; day: Day; hidden: boolean }) {
  const body = (
    <>
      <span className="agenda-date">
        <span className="songket" />
        <span className="fade" />
        <span className="num">{day.d}<small>{MONTHS[day.m]} {day.y}</small></span>
      </span>
      <span className="agenda-body">
        <span>
          <em>{item.status}</em>
          <strong>{item.judul}</strong>
          <span>{long(day.y, day.m, day.d)}</span>
        </span>
        {item.href ? (
          <span className="agenda-more">
            <b>Lihat detail agenda</b>
            <i><img src="/a/ec5712518c36f11d.svg" alt="" /><img src="/a/3a3c42b32e8343f7.svg" alt="" /></i>
          </span>
        ) : (
          <span className="agenda-more none">Detail agenda belum tersedia</span>
        )}
      </span>
    </>
  );
  return item.href
    ? <Link href={item.href} className="agenda-card" inert={hidden}>{body}</Link>
    : <div className="agenda-card plain" inert={hidden}>{body}</div>;
}

function Slides({ items, day }: { items: AgendaItem[]; day: Day }) {
  const [i, setI] = useState(0);
  const go = (d: number) => setI((v) => Math.min(items.length - 1, Math.max(0, v + d)));
  const swipe = useSwipe(go);
  const many = items.length > 1;
  return (
    <div className={many ? "agenda-slides many" : "agenda-slides"}>
      <div className="agenda-window" {...(many ? swipe : {})}>
        <div className="agenda-rail" style={{ transform: `translateX(-${i * 100}%)` }}>
          {items.map((item, n) => <Card key={item.judul} item={item} day={day} hidden={n !== i} />)}
        </div>
      </div>
      {many && (
        <div className="agenda-nav">
          <button aria-label="Agenda sebelumnya" disabled={i === 0} onClick={() => go(-1)}><img src="/a/bad8a5f0438f15a4.svg" alt="" /></button>
          <span aria-live="polite">{i + 1} / {items.length}</span>
          <button aria-label="Agenda berikutnya" disabled={i === items.length - 1} onClick={() => go(1)}><img src="/a/ec5712518c36f11d.svg" alt="" /></button>
        </div>
      )}
    </div>
  );
}

export function Agenda() {
  const [sel, setSel] = useState<{ y: number; m: number; d: number | null }>({ y: 2025, m: 10, d: 13 });
  const { y, m, d } = sel;
  const lead = (new Date(y, m, 1).getDay() + 6) % 7;
  const days = new Date(y, m + 1, 0).getDate();
  const items = d ? agenda[key(y, m, d)] : undefined;

  // pindah bulan: langsung pilih tanggal beragenda pertama, kalau ada
  const shift = (step: number) => {
    const t = new Date(y, m + step, 1);
    const prefix = key(t.getFullYear(), t.getMonth(), 1).slice(0, 8);
    const first = Object.keys(agenda).filter((k) => k.startsWith(prefix)).sort()[0];
    setSel({ y: t.getFullYear(), m: t.getMonth(), d: first ? Number(first.slice(8)) : null });
  };

  return (
    <>
      {items && d ? (
        <Slides key={key(y, m, d)} items={items} day={{ y, m, d }} />
      ) : (
        <div className="agenda-slides">
          <div className="agenda-card empty" aria-live="polite">
            {d && <em>{long(y, m, d)}</em>}
            <strong>Belum ada agenda terjadwal</strong>
            <span>Agenda baru akan tampil di sini.</span>
          </div>
        </div>
      )}
      <div className="calendar">
        <div className="cal-head">
          <b>{MONTHS[m]} {y}</b>
          <div>
            <button aria-label="Bulan sebelumnya" onClick={() => shift(-1)}><img src="/a/97002167634e2852.svg" alt="" /></button>
            <button aria-label="Bulan berikutnya" onClick={() => shift(1)}><img src="/a/dc7bc027f67cc820.svg" alt="" /></button>
          </div>
        </div>
        <div className="cal-grid">
          {["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"].map((n) => <small key={n}>{n}</small>)}
          {Array.from({ length: lead }, (_, n) => <span key={`e${n}`} />)}
          {Array.from({ length: days }, (_, n) => {
            const count = agenda[key(y, m, n + 1)]?.length ?? 0;
            return (
              <button
                key={n}
                className={[count && "has", d === n + 1 && "sel"].filter(Boolean).join(" ")}
                aria-pressed={d === n + 1}
                aria-label={`${n + 1} ${MONTHS[m]} ${y}, ${count ? `${count} agenda` : "tidak ada agenda"}`}
                onClick={() => setSel({ y, m, d: n + 1 })}
              >
                {n + 1}
              </button>
            );
          })}
        </div>
      </div>
    </>
  );
}
