import Link from "next/link";
import { Gallery } from "@/components/News";

const related = [
  ["1cad1b8ef9af4f2d", "Persiapan Penilaian Presentasi Kepala Daerah pada IGA 2025", "5 November 2025"],
  ["705fb3f9422a48f2", "Local Dialogue Pembelajaran Praktik Baik Pengelolaan Air Limbah Perkotaan", "4 November 2025"],
  ["2f283e9fd6fd0dee", "Optimalisasi Peran Unit Pengendalian Gratifikasi (UPG) Tahun 2025", "3 November 2025"],
  ["5a3ad2e589c9f360", "Rapat Pembahasan Kegiatan Prioritas Pembangunan Daerah Tahun 2026", "31 Oktober 2025"],
  ["98383ea92c55bf88", "FGD Mekanisme Pengendalian dan Evaluasi", "21 Februari 2022"],
];

function Photo({ src, caption, className }: { src: string; caption: string; className?: string }) {
  return (
    <figure className={className}>
      <img src={`/a/${src}.png`} alt={caption} />
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

export default function DetailBerita() {
  return (
    <section className="page">
      <div className="wrap article-wrap">
        <header>
          <div className="crumbs">
            <Link href="/">Beranda</Link>
            <img src="/a/eacc9b922a332741.svg" alt="" />
            <Link href="/berita">Berita</Link>
            <img src="/a/eacc9b922a332741.svg" alt="" />
            <b>Kegiatan Sidak Pasar</b>
          </div>
          <h1>Kegiatan Sidak Pasar di Kota Palembang</h1>
          <p className="meta"><em>Bidang Perekonomian, SDA dan Sosial</em>1 Oktober 2024</p>
        </header>
        <div className="article-cols">
          <article>
            <Gallery />
            <p>Tim Bapperida Kota Palembang meninjau beberapa pasar tradisional untuk melihat langsung kondisi sarana, kebersihan, dan kegiatan jual beli. Hasil tinjauan menjadi bahan masukan bagi perencanaan pembangunan di bidang perekonomian.</p>
            <p>Di setiap lokasi, tim berbincang dengan pedagang mengenai kebutuhan mereka, mulai dari kondisi lapak sampai akses keluar masuk barang.</p>
            <Photo className="wide" src="120e37d181ed6d81" caption="Petugas mendengarkan masukan pedagang sayur." />
            <h2>Kondisi lapak dan sarana pasar</h2>
            <p>Peninjauan mencakup area lapak basah, lapak kering, dan jalur pengunjung. Tim mencatat bagian yang sudah tertata baik dan bagian yang masih perlu diperbaiki.</p>
            <div className="duo">
              <Photo src="90c6956c28dd6363" caption="Lapak ikan segar di area luar." />
              <Photo src="01c8e7aeeae11465" caption="Lorong lapak di bagian dalam." />
            </div>
            <p>Catatan dari lapangan selanjutnya dibahas bersama perangkat daerah terkait sebagai bahan penyusunan program.</p>
            <footer>Dibuat 1 Oktober 2024 pukul 08.22</footer>
          </article>
          <aside>
            <h3>Berita terkait</h3>
            {related.map(([img, judul, tgl]) => (
              <Link href="/berita/detail" key={judul} className="related">
                <span className="zoom"><img src={`/a/${img}.png`} alt="" /></span>
                <span><b>{judul}</b><small>{tgl}</small></span>
              </Link>
            ))}
            <Link href="/berita" className="btn btn-line">Lihat Semua Berita</Link>
          </aside>
        </div>
      </div>
    </section>
  );
}
