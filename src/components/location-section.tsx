export default function LocationSection() {
  return (
    <section className="py-20 lg:py-28 bg-white" id="lokasi">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-block text-accent font-semibold text-sm uppercase tracking-wider mb-3">
            Lokasi
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-text-primary leading-tight">
            Temukan Kami di{" "}
            <span className="gradient-text">Malang</span>
          </h2>
          <p className="text-text-secondary mt-4 text-lg max-w-2xl mx-auto">
            Kunjungi kantor kami atau hubungi untuk penjemputan di lokasi Anda.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Map */}
          <div className="lg:col-span-2 rounded-2xl overflow-hidden shadow-lg border border-gray-100">
            {/* [Ganti src dengan embed Google Maps yang benar] */}
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3951.521!2d112.624207!3d-7.9449737!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd629dc3c5c1ed5%3A0x186ccb50bed47c88!2sSewa%20mobil%20malang%20Kdstrans!5e0!3m2!1sid!2sid!4v1711900000000!5m2!1sid!2sid"
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Lokasi KDS Trans Malang"
              className="w-full"
            />
          </div>

          {/* Info */}
          <div className="space-y-6">
            <div className="bg-bg-warm rounded-2xl p-6 border border-gray-100">
              <h3 className="font-bold text-text-primary mb-4 flex items-center gap-2">
                <svg className="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                Alamat
              </h3>
              <p className="text-text-secondary text-sm leading-relaxed">
                Jl. Kendalsari VIII No.9, Tulusrejo
                <br />
                Kec. Lowokwaru
                <br />
                Kota Malang, Jawa Timur
              </p>
            </div>

            <div className="bg-bg-warm rounded-2xl p-6 border border-gray-100">
              <h3 className="font-bold text-text-primary mb-4 flex items-center gap-2">
                <svg className="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Jam Operasional
              </h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-text-secondary">
                  <span>Senin — Minggu</span>
                  <span className="font-semibold text-accent">24 Jam</span>
                </div>
                <div className="flex justify-between text-text-secondary">
                  <span>Hari Libur Nasional</span>
                  <span className="font-semibold text-accent">Buka</span>
                </div>
              </div>
            </div>

            <div className="bg-bg-warm rounded-2xl p-6 border border-gray-100">
              <h3 className="font-bold text-text-primary mb-4 flex items-center gap-2">
                <svg className="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                Kontak
              </h3>
              <div className="space-y-2 text-sm text-text-secondary">
                {/* [Ganti dengan nomor asli] */}
                <p>WhatsApp: <span className="font-semibold">0812-3456-7890</span></p>
                <p>Telepon: <span className="font-semibold">0812-3456-7890</span></p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
