"use client";

import { useState } from "react";

const FAQ_ITEMS = [
  {
    q: "Apakah harga sudah termasuk BBM dan driver?",
    a: "Ya, untuk layanan sewa mobil dengan driver, harga sudah termasuk BBM dan jasa driver. Untuk sewa lepas kunci (tanpa driver), BBM ditanggung penyewa. Semua harga sudah kami sampaikan secara transparan sebelum booking.",
  },
  {
    q: "Bagaimana cara booking sewa mobil?",
    a: "Sangat mudah! Cukup hubungi kami via WhatsApp, sampaikan tanggal, tujuan, dan jenis kendaraan yang diinginkan. Tim kami akan merespons dalam hitungan menit dan memberikan penawaran terbaik.",
  },
  {
    q: "Apakah bisa sewa mobil lepas kunci?",
    a: "Bisa. Kami menyediakan layanan sewa lepas kunci dengan syarat tertentu, seperti KTP, SIM A aktif, dan deposit. Hubungi kami untuk detail persyaratan lengkapnya.",
  },
  {
    q: "Kendaraan apa saja yang tersedia?",
    a: "Kami memiliki armada lengkap: Toyota Avanza, Innova Reborn, Fortuner, Mitsubishi Pajero, Toyota Hiace Commuter, dan Isuzu Elf. Semua dalam kondisi prima dan terawat.",
  },
  {
    q: "Apakah melayani perjalanan luar kota?",
    a: "Tentu! Kami melayani perjalanan ke Surabaya, Banyuwangi, Jogja, Bali, dan kota-kota lainnya. Hubungi kami untuk mendapatkan penawaran harga khusus perjalanan luar kota.",
  },
  {
    q: "Bagaimana jika ada kendala atau darurat di jalan?",
    a: "Kami memiliki tim support yang siap 24 jam. Jika terjadi kendala, langsung hubungi nomor darurat kami. Kami akan segera mengirim bantuan atau kendaraan pengganti.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="py-20 lg:py-28 bg-bg-warm" id="faq">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block text-accent font-semibold text-sm uppercase tracking-wider mb-3">
            FAQ
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-text-primary leading-tight">
            Pertanyaan yang{" "}
            <span className="gradient-text">Sering Diajukan</span>
          </h2>
          <p className="text-text-secondary mt-4 text-lg">
            Temukan jawaban atas pertanyaan umum seputar layanan kami.
          </p>
        </div>

        <div className="space-y-4">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = open === idx;
            return (
              <div
                key={idx}
                className={`rounded-2xl border transition-all ${
                  isOpen
                    ? "bg-white border-accent/20 shadow-lg"
                    : "bg-white border-gray-100 hover:border-gray-200"
                }`}
              >
                <button
                  onClick={() => setOpen(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between px-6 py-5 text-left"
                  aria-expanded={isOpen}
                  id={`faq-${idx}`}
                >
                  <span className="font-semibold text-text-primary pr-4">
                    {item.q}
                  </span>
                  <svg
                    className={`w-5 h-5 flex-shrink-0 text-accent transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  <p className="px-6 pb-5 text-text-secondary text-sm leading-relaxed">
                    {item.a}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
