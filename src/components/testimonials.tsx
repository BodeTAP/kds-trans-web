const WHATSAPP_NUMBER = "6281234567890";
const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Halo KDS Trans, saya ingin bertanya tentang sewa mobil.")}`;

// [Ganti dengan testimoni pelanggan asli]
const TESTIMONIALS = [
  {
    name: "Budi Santoso",
    role: "Wisatawan dari Jakarta",
    text: "Pelayanan luar biasa! Driver ramah, mobil bersih dan wangi. Perjalanan ke Bromo sangat menyenangkan. Pasti pakai KDS Trans lagi kalau ke Malang.",
    rating: 5,
    initial: "BS",
  },
  {
    name: "Sari Dewi",
    role: "Family Trip",
    text: "Sewa Innova untuk keluarga selama 3 hari. Harga fix, tidak ada tambahan apapun. Anak-anak nyaman, driver sabar. Recommended banget!",
    rating: 5,
    initial: "SD",
  },
  {
    name: "Ahmad Rizki",
    role: "Rombongan Kantor",
    text: "Booking Hiace untuk outing kantor 20 orang. Koordinasi mudah via WhatsApp, tepat waktu, kendaraan nyaman. Terima kasih KDS Trans!",
    rating: 5,
    initial: "AR",
  },
  {
    name: "Linda Kusuma",
    role: "Wisatawan dari Surabaya",
    text: "Pertama kali pakai jasa rental di Malang, dan langsung cocok. Harga jelas, armada bagus, driver-nya tahu jalan-jalan alternatif.",
    rating: 5,
    initial: "LK",
  },
  {
    name: "Dimas Pratama",
    role: "Honeymoon Trip",
    text: "Sewa Fortuner untuk honeymoon ke Batu & Bromo. Mobilnya mewah, bersih, serasa punya sendiri. Driver-nya juga jago foto, haha!",
    rating: 5,
    initial: "DP",
  },
  {
    name: "Rina Fitriani",
    role: "Solo Traveler",
    text: "Sebagai traveler solo, safety itu penting. Driver KDS Trans sangat profesional dan saya merasa aman sepanjang perjalanan. Top!",
    rating: 4,
    initial: "RF",
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 lg:py-28 bg-white" id="testimoni">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block text-accent font-semibold text-sm uppercase tracking-wider mb-3">
            Testimoni
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-text-primary leading-tight">
            Apa Kata{" "}
            <span className="gradient-text">Pelanggan Kami</span>
          </h2>
          <p className="text-text-secondary mt-4 text-lg max-w-2xl mx-auto">
            Ratusan pelanggan sudah merasakan layanan KDS Trans. Berikut
            beberapa cerita mereka.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.name}
              className="bg-bg-warm rounded-2xl p-7 border border-gray-100 hover:shadow-lg transition-shadow"
            >
              {/* Stars */}
              <div className="flex gap-0.5 mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className={`w-4 h-4 ${i < t.rating ? "text-gold-star" : "text-gray-200"}`}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              {/* Quote */}
              <p className="text-text-secondary text-sm leading-relaxed mb-6 italic">
                &ldquo;{t.text}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold text-sm">
                  {t.initial}
                </div>
                <div>
                  <div className="font-semibold text-sm text-text-primary">
                    {t.name}
                  </div>
                  <div className="text-xs text-text-light">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-14">
          <a
            href={WHATSAPP_LINK}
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
