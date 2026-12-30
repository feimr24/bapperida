import Link from "next/link";
import { Chart, Tabs } from "@/components/Org";
import { staff } from "@/components/staff";

export default function Struktur() {
  return (
    <>
      <section className="page org-top">
        <div className="wrap">
          <div className="crumbs">
            <Link href="/">Beranda</Link>
            <img src="/a/3899e5a5e8e8bf68.svg" alt="" />
            <span>Tentang Kami</span>
            <img src="/a/3899e5a5e8e8bf68.svg" alt="" />
            <b>Struktur Organisasi</b>
          </div>
          <h1 className="title">Struktur Organisasi</h1>
          <p className="lead">Badan Perencanaan Pembangunan, Riset dan Inovasi Daerah Kota Palembang, menurut Peraturan Wali Kota Palembang Nomor 38 Tahun 2025.</p>
          <div className="chief-card">
            <span className="songket faint" />
            <div className="chief-text">
              <span>Kepala Bapperida Kota Palembang</span>
              <h2>H. Muhammad Yanurpan Yani, S.Sos., M.M.</h2>
              <p>Kepala Badan mempunyai tugas membantu wali kota dalam melaksanakan fungsi penunjang urusan di bidang perencanaan pembangunan daerah, penelitian, dan pengembangan.</p>
            </div>
            <div className="chief-photo"><img src="/a/a76b9277cf538335.png" alt="Kepala Bapperida" /></div>
          </div>
        </div>
      </section>

      <section className="sheet sheet-grey bagan-sec">
        <div className="wrap">
          <h2 className="h44">Bagan struktur</h2>
          <Chart />
        </div>
      </section>

      <div className="sheet-bg-grey">
        <section className="sheet sheet-white staff-sec">
          <div className="wrap">
            <Tabs items={staff.map(({ id, tab }) => ({ id, tab }))} />
            {staff.map((s) => (
              <div key={s.id} id={s.id} className="bidang">
                <div className="bidang-head"><h3>{s.title}</h3><span>{s.people.length} pegawai</span></div>
                <div className="people">
                  {s.people.map(([nama, jabatan, foto, lead], i) => (
                    <div key={i} className={lead ? "person lead-person" : "person"}>
                      <span className="zoom"><img src={`/a/${foto}.png`} alt="" loading="lazy" /></span>
                      <b>{nama}</b>
                      <small>{jabatan}</small>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
