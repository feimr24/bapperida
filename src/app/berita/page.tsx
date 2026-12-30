import Link from "next/link";
import { Filter, Highlight, AllNews } from "@/components/News";

const rows = [
  ["2f283e9fd6fd0dee", "Sekretariat", "Optimalisasi Peran Unit Pengendalian Gratifikasi (UPG) Tahun 2025", "3 November 2025"],
  ["98383ea92c55bf88", "Bidang Perencanaan, Pengendalian dan Evaluasi", "FGD Mekanisme Pengendalian dan Evaluasi", "21 Februari 2022"],
  ["d1e41ca6eb176130", "Bidang Perekonomian, SDA dan Sosial", "Beralih Dari BPJS Mandiri ke KIS, Warga Mesti Lapor RT / Camat", "21 Februari 2022"],
];

const picks = [
  ["f6269ea8fdc1ed89", "Bidang Riset dan Inovasi Daerah", "Mari Saksikan Presentasi Kepala Daerah Innovative Government Award 2025 Hari ke-3", "5 November 2025"],
  ["977c1ec52f6fb008", "Bidang Infrastruktur dan Pengembangan Wilayah", "Kegiatan Susur Sungai Musi Bersama Wali Kota dan Bappeda Litbang Palembang", "Sekitar 1 tahun lalu"],
];

export default function Berita() {
  return (
    <>
      <section className="page news-top">
        <div className="wrap">
          <h1>Berita</h1>
          <p className="lead">Kabar dan kegiatan Bapperida Kota Palembang.</p>
          <Filter />
          <Highlight />
        </div>
      </section>

      <section className="sheet sheet-grey terkini">
        <div className="wrap two">
          <div>
            <h2 className="h44">Berita terkini</h2>
            <Link href="/berita/detail" className="main-news">
              <span className="main-photo"><img src="/a/1cad1b8ef9af4f2d.png" alt="" /></span>
              <em>Bidang Riset dan Inovasi Daerah</em>
              <b>Persiapan Penilaian Presentasi Kepala Daerah pada Innovative Government Award (IGA) 2025</b>
              <small>5 November 2025</small>
            </Link>
            {rows.map(([img, bidang, judul, tgl]) => (
              <Link href="/berita/detail" key={img} className="list-row">
                <span className="zoom"><img src={`/a/${img}.png`} alt="" /></span>
                <span><em>{bidang}</em><b>{judul}</b><small>{tgl}</small></span>
              </Link>
            ))}
          </div>
          <div>
            <h2 className="h44">Berita pilihan</h2>
            {picks.map(([img, bidang, judul, tgl]) => (
              <Link href="/berita/detail" key={img} className="photo-card">
                <img src={`/a/${img}.png`} alt="" />
                <span><em>{bidang}</em><b>{judul}</b><small>{tgl}</small></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <div className="sheet-bg-grey">
        <section className="sheet sheet-white semua">
          <div className="wrap">
            <div className="banner">
              <span className="songket faint" />
              <div>
                <h3>Punya usulan pembangunan untuk lingkungan Anda?</h3>
                <span className="btn btn-white">Sampaikan lewat RASAN</span>
              </div>
              <img src="/a/b83863252d3f7bea.svg" alt="Logo RASAN" />
            </div>
            <AllNews />
          </div>
        </section>
      </div>
    </>
  );
}
