export type AiDocItem = {
  slug: string;
  title: string;
  description: string;
  category: string;
};

export type AiDocGroup = {
  category: string;
  color: string;
  items: AiDocItem[];
};

export const aiDocGroups: AiDocGroup[] = [
  {
    category: "Produk",
    color: "bg-azure-500",
    items: [
      { slug: "produk/tokyo8", title: "Pupuk Hayati dan Biostimulan Mikroba", description: "Kenali TOKYO8, bedanya dengan pupuk organik, dan cara menggunakannya bersama NPK atau urea.", category: "Produk" },
      { slug: "produk/kandungan-mikroba", title: "Kandungan 1.500+ Strain", description: "Penjelasan konsorsium mikroba dan kenapa keragaman penting.", category: "Produk" },
      { slug: "produk/sertifikasi-jas", title: "Sertifikasi JAS Organik", description: "Apa arti sertifikasi JAS dan implikasinya.", category: "Produk" },
    ],
  },
  {
    category: "Cara Kerja",
    color: "bg-leaf-500",
    items: [
      { slug: "cara-kerja/tanah-hidup", title: "Memulihkan Tanah Hidup", description: "Mekanisme pemulihan struktur tanah secara biologis.", category: "Cara Kerja" },
      { slug: "cara-kerja/perisai-akar", title: "Perisai Akar & Nutrisi", description: "Bagaimana TOKYO8 mendukung serapan nutrisi tanaman.", category: "Cara Kerja" },
    ],
  },
  {
    category: "Efisiensi",
    color: "bg-earth-500",
    items: [
      { slug: "efisiensi/serapan-pupuk", title: "Optimalisasi Serapan NPK", description: "Sinergi dengan pupuk makro untuk efisiensi dosis.", category: "Efisiensi" },
      { slug: "efisiensi/hedge-finansial", title: "Benteng Harga Pupuk", description: "Strategi mengurangi dampak fluktuasi harga pupuk global.", category: "Efisiensi" },
    ],
  },
  {
    category: "Kemitraan",
    color: "bg-azure-700",
    items: [
      { slug: "kemitraan/b2b", title: "Program B2B & Distributor", description: "Jalur kemitraan strategis dan distributor wilayah.", category: "Kemitraan" },
      { slug: "kemitraan/lcu", title: "Sewa Pabrik Portabel (LCU)", description: "Unit produksi mikroba lokal untuk perkebunan skala besar.", category: "Kemitraan" },
    ],
  },
  {
    category: "FAQ",
    color: "bg-leaf-600",
    items: [
      { slug: "faq/umum", title: "Pertanyaan Umum", description: "Jawaban atas pertanyaan paling sering tentang TOKYO8.", category: "FAQ" },
    ],
  },
];

export const aiDocs = aiDocGroups.flatMap((group) => group.items);

export const getAiDoc = (slug: string) => aiDocs.find((doc) => doc.slug === slug);
