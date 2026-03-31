const STATS = [
  { value: "5.0", label: "Rating Google", icon: "⭐" },
  { value: "66+", label: "Review Pelanggan", icon: "💬" },
  { value: "500+", label: "Perjalanan Selesai", icon: "🚗" },
  { value: "24/7", label: "Layanan Tersedia", icon: "🕐" },
];

// [Ganti dengan data asli dari Google Maps]

export default function SocialProof() {
  return (
    <section className="relative py-12 lg:py-16 bg-white" id="social-proof">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="text-center p-6 rounded-2xl bg-bg-warm border border-gray-100 hover:border-accent/30 hover:shadow-lg transition-all group"
            >
              <div className="text-3xl mb-2">{stat.icon}</div>
              <div className="text-3xl lg:text-4xl font-black text-primary group-hover:text-accent transition-colors">
                {stat.value}
              </div>
              <div className="text-sm text-text-secondary mt-1 font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Trust badges */}
        <div className="flex flex-wrap items-center justify-center gap-6 mt-10 pt-8 border-t border-gray-100">
          <div className="flex items-center gap-2 text-text-secondary text-sm">
            <svg className="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
            Terdaftar & Legal
          </div>
          <div className="flex items-center gap-2 text-text-secondary text-sm">
            <svg className="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            Asuransi Kendaraan
          </div>
          <div className="flex items-center gap-2 text-text-secondary text-sm">
            <svg className="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Tepat Waktu
          </div>
          <div className="flex items-center gap-2 text-text-secondary text-sm">
            <svg className="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            Harga Transparan
          </div>
        </div>
      </div>
    </section>
  );
}
