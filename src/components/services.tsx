const WHATSAPP_NUMBER = "6281234567890";

const SERVICES = [
  {
    title: "Sewa Mobil Harian",
    description: "Avanza, Innova, Fortuner, Pajero — pilih sesuai kebutuhan. Tersedia dengan atau tanpa driver.",
    icon: "🚗",
    price: "Mulai Rp 350.000/hari",
    features: ["Termasuk driver", "BBM ditanggung", "Antar-jemput gratis"],
  },
  {
    title: "Sewa Hiace & Elf",
    description: "Kendaraan besar untuk rombongan, wisata bersama, atau acara kantor. Kapasitas 12-19 penumpang.",
    icon: "🚐",
    price: "Mulai Rp 800.000/hari",
    features: ["Cocok untuk rombongan", "AC dobel blower", "Bagasi luas"],
  },
  {
    title: "Paket Wisata Bromo",
    description: "Sunrise Bromo, Pasir Berbisik, Bukit Teletubbies — semua dalam satu paket lengkap.",
    icon: "🌄",
    price: "Mulai Rp 600.000/orang",
    features: ["Open trip & private", "Guide lokal", "Tiket masuk termasuk"],
  },
  {
    title: "City Tour Malang-Batu",
    description: "Jatim Park, Museum Angkut, Coban Rondo, Paralayang Batu — kami antar ke semua destinasi.",
    icon: "🏔️",
    price: "Mulai Rp 450.000/hari",
    features: ["Rute fleksibel", "Rekomendasi wisata", "Durasi 8-12 jam"],
  },
  {
    title: "Travel Antar Kota",
    description: "Malang–Surabaya, Malang–Jogja, Malang–Bali — aman dan tepat waktu dengan driver berpengalaman.",
    icon: "🛣️",
    price: "Hubungi untuk harga",
    features: ["Door to door", "Jadwal fleksibel", "Kendaraan nyaman"],
  },
  {
    title: "Drop Bandara / Stasiun",
    description: "Antar & jemput dari bandara Juanda, stasiun Malang, atau terminal. Tepat waktu, tanpa ribet.",
    icon: "✈️",
    price: "Mulai Rp 250.000",
    features: ["On-time guarantee", "Tracking real-time", "24 jam tersedia"],
  },
];

// [Ganti harga dan detail dengan data asli]

export default function Services() {
  return (
    <section className="py-20 lg:py-28 bg-white" id="layanan">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block text-accent font-semibold text-sm uppercase tracking-wider mb-3">
            Layanan Kami
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-text-primary leading-tight">
            Pilihan Layanan untuk{" "}
            <span className="gradient-text">Setiap Kebutuhan</span>
          </h2>
          <p className="text-text-secondary mt-4 text-lg max-w-2xl mx-auto">
            Dari sewa harian hingga paket wisata lengkap — kami siap melayani
            perjalanan Anda di Malang dan sekitarnya.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {SERVICES.map((s) => (
            <div
              key={s.title}
              className="group relative bg-bg-warm rounded-2xl p-7 border border-gray-100 hover:border-accent/30 hover:shadow-xl transition-all"
            >
              <div className="text-4xl mb-4">{s.icon}</div>
              <h3 className="text-xl font-bold text-text-primary mb-2 group-hover:text-primary transition-colors">
                {s.title}
              </h3>
              <p className="text-text-secondary text-sm leading-relaxed mb-4">
                {s.description}
              </p>
              <div className="text-primary font-bold text-lg mb-4">
                {s.price}
              </div>
              <ul className="space-y-2 mb-6">
                {s.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-text-secondary">
                    <svg className="w-4 h-4 text-accent flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Halo KDS Trans, saya tertarik dengan layanan ${s.title}.`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-accent font-semibold text-sm hover:text-accent-dark transition-colors group/link"
              >
                Hubungi Sekarang
                <svg className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-14">
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Halo KDS Trans, saya ingin bertanya tentang layanan Anda.")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-accent hover:bg-accent-dark text-white font-bold text-lg shadow-xl hover:shadow-2xl transition-all hover:-translate-y-1"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Hubungi Sekarang
          </a>
        </div>
      </div>
    </section>
  );
}
