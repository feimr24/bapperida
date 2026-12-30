// Data agenda, kunci berformat tahun-bulan-tanggal. Entri bertanda "contoh" hanya data peragaan.
export type AgendaItem = { judul: string; status: string; href?: string };

export const agenda: Record<string, AgendaItem[]> = {
  "2025-11-13": [
    { judul: "Agenda 13 November 2025", status: "Sudah berlangsung", href: "/agenda/13-november-2025" },
    { judul: "Rapat Koordinasi (contoh)", status: "Sudah berlangsung" },
  ],
  "2025-11-20": [{ judul: "Sosialisasi Program (contoh)", status: "Sudah berlangsung" }],
};
