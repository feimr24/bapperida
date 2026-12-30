import Link from "next/link";

export default function DetailAgenda() {
  const info = [
    ["Tanggal", "Kamis, 13 November 2025"],
    ["Waktu", "Belum dicantumkan"],
    ["Tempat", "Belum dicantumkan"],
    ["Status", "Sudah berlangsung"],
  ];
  return (
    <section className="page">
      <div className="wrap stack40">
        <div className="crumbs">
          <Link href="/">Beranda</Link>
          <img src="/a/3899e5a5e8e8bf68.svg" alt="" />
          <b>Agenda 13 November 2025</b>
        </div>
        <h1 className="title">Agenda 13 November 2025</h1>
        <div className="agenda-detail">
          <div>
            <div className="agenda-hero">
              <span className="songket" />
              <span className="fade" />
              <span className="num">13<small>November 2025</small></span>
            </div>
            <div className="agenda-note">
              <h3>Keterangan</h3>
              <p>Agenda 13 November 2025</p>
              <small>Dibuat 13 November 2025 pukul 07.48</small>
            </div>
          </div>
          <aside>
            <h3>Informasi agenda</h3>
            <dl>
              {info.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd className={v.startsWith("Belum") ? "muted" : ""}>{v}</dd>
                </div>
              ))}
            </dl>
            <Link href="/" className="btn btn-dark">Kembali ke Beranda</Link>
          </aside>
        </div>
      </div>
    </section>
  );
}
