import Link from "next/link";
import { Hero, Sites, Video } from "@/components/Home";
import { Agenda } from "@/components/Agenda";

const rows = [
  { t: "FGD Mekanisme Pengendalian dan Evaluasi", img: "98383ea92c55bf88" },
  { t: "FGD Mekanisme Pengendalian dan Evaluasi", img: "98383ea92c55bf88" },
  { t: "FGD Mekanisme Pengendalian dan Evaluasi", img: "98383ea92c55bf88" },
  { t: "Beralih Dari BPJS Mandiri ke KIS, Warga Mesti Lapor RT / Camat", img: "d1e41ca6eb176130" },
  { t: "Beralih Dari BPJS Mandiri ke KIS, Warga Mesti Lapor RT / Camat", img: "d1e41ca6eb176130" },
];

const posts = [
  ["1cad1b8ef9af4f2d", "Kepala Bappeda Litbang Kota Palembang (Dr. Korlena, ST., MT.)..."],
  ["705fb3f9422a48f2", "Local Dialogue Pembelajaran Praktik Baik Pengelolaan Air Limbah..."],
  ["2f283e9fd6fd0dee", "Menghadiri Optimalisasi Peran Unit Pengendalian Gratifikasi (UPG)..."],
  ["5a3ad2e589c9f360", "Kabid Infrastruktur dan Pengembangan Wilayah Bappeda Litbang Kota..."],
];

export default function Beranda() {
  return (
    <>
      <Hero />

      <section className="sheet sheet-white overlap sites-sec">
        <div className="wrap">
          <div className="head">
            <h2>Website Terkait</h2>
            <span className="btn btn-line">Lihat Semua</span>
          </div>
          <Sites />
        </div>
      </section>

      <section className="video-sec">
        <div className="wrap">
          <div className="head">
            <div>
              <h2 style={{ maxWidth: 820 }}>Mengenal RASAN, portal aspirasi warga Palembang</h2>
              <p className="lead">Video singkat tentang cara warga Kota Palembang menyampaikan usulan pembangunan di lingkungannya. Putar langsung di halaman ini.</p>
            </div>
            <div className="actions">
              <span className="btn btn-line">Video Lainnya</span>
              <span className="btn btn-dark">Buka RASAN</span>
            </div>
          </div>
          <Video />
        </div>
      </section>

      <div className="sheet-bg-white">
        <section className="sheet sekapur">
          <div className="songket faint" />
          <div className="sekapur-glow" />
          <div className="wrap">
            <div className="sambutan">
              <h2>Sekapur Sirih</h2>
              <div>
                <p>Selamat datang di halaman web resmi Badan Perencanaan Pembangunan, Riset dan Inovasi Daerah (Bapperida) Kota Palembang.</p>
                <p>Diharapkan dengan adanya halaman web ini, dapat membantu penyebarluasan informasi publik di lingkungan Pemerintah Kota Palembang, khususnya yang terkait dengan perencanaan pembangunan, riset dan inovasi daerah.</p>
                <p>Bersama wujudkan visi <b>Palembang Berdaya, Palembang Sejahtera, yang berkelanjutan!</b></p>
              </div>
            </div>
            <div className="kutipan">
              <div>
                <blockquote>“Perencanaan hari ini, kejayaan esok hari. Bapperida melangkah bersama untuk Palembang Berdaya, Palembang Sejahtera, yang Berkelanjutan.”</blockquote>
                <p className="who">H. Muhammad Yanurpan Yani, S.Sos., M.M.<small>Kepala Bapperida Kota Palembang</small></p>
              </div>
              <div className="kaban"><img src="/a/a76b9277cf538335.png" alt="Kepala Bapperida Kota Palembang" /></div>
            </div>
          </div>
        </section>
      </div>

      <div className="sheet-bg-dark">
        <section className="sheet sheet-grey info">
          <div className="wrap">
            <div className="head">
              <h2>Informasi Bapperida</h2>
              <Link href="/berita" className="btn btn-line">Selengkapnya</Link>
            </div>
            <div className="info-news">
              <Link href="/berita/detail" className="lead-news">
                <span className="lead-photo"><img src="/a/f6269ea8fdc1ed89.png" alt="" /></span>
                <b>Mari saksikan Presentasi Kepala Daerah Innovative Government Award 2025 Hari ke-3</b>
                <small>Selasa, 5 November 2025</small>
              </Link>
              <div className="latest">
                <h3>Berita Terkini</h3>
                {rows.map((r, i) => (
                  <Link href="/berita/detail" key={i} className="news-row">
                    <span><b>{r.t}</b><small>Selasa, 21 Februari 2022</small></span>
                    <img src={`/a/${r.img}.png`} alt="" />
                  </Link>
                ))}
              </div>
            </div>
            <div className="agenda">
              <h3>Agenda</h3>
              <div className="agenda-in">
                <Agenda />
              </div>
            </div>
          </div>
        </section>
      </div>

      <div className="sheet-bg-grey">
        <section className="sheet sheet-white social">
          <div className="wrap">
            <div className="head">
              <h2>Social Media</h2>
              <span className="btn btn-line">Selengkapnya</span>
            </div>
            <div className="posts">
              {posts.map(([img, t]) => (
                <article key={img}>
                  <img src={`/a/${img}.png`} alt="" />
                  <p>{t}</p>
                  <small>5 hours ago</small>
                  <u>Ke Instagram</u>
                </article>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
