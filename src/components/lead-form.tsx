"use client";

import { useState, type FormEvent } from "react";

const WHATSAPP_NUMBER = "6281234567890"; // [Ganti dengan nomor WA asli]

export default function LeadForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!name.trim()) errs.name = "Nama wajib diisi";
    if (!phone.trim()) errs.phone = "Nomor WhatsApp wajib diisi";
    else if (!/^[0-9+\-\s]{8,15}$/.test(phone.trim()))
      errs.phone = "Format nomor tidak valid";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    // Build WhatsApp message
    const waMsg = encodeURIComponent(
      `Halo KDS Trans!\n\nNama: ${name}\nWhatsApp: ${phone}\nKebutuhan: ${message || "-"}\n\nSaya tertarik dengan layanan Anda.`
    );
    const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${waMsg}`;

    // Open WhatsApp
    window.open(waUrl, "_blank");
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <section className="py-20 lg:py-28 bg-gradient-to-br from-primary-dark to-primary" id="kontak">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-10 border border-white/10">
            <div className="w-20 h-20 rounded-full bg-accent/20 flex items-center justify-center mx-auto mb-6">
              <svg className="w-10 h-10 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-white mb-3">
              Terima Kasih! 🎉
            </h3>
            <p className="text-white/70 mb-6">
              Pesan Anda telah terkirim. Tim kami akan segera menghubungi Anda
              via WhatsApp. Jika belum mendapat respons dalam 15 menit, silakan
              hubungi langsung.
            </p>
            <button
              onClick={() => setSubmitted(false)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border-2 border-white/20 text-white font-semibold hover:bg-white/10 transition-all"
            >
              Kirim Pesan Lagi
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 lg:py-28 bg-gradient-to-br from-primary-dark to-primary" id="kontak">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left content */}
          <div>
            <span className="inline-block text-accent font-semibold text-sm uppercase tracking-wider mb-3">
              Hubungi Kami
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight mb-6">
              Siap untuk{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-secondary-light">
                Perjalanan
              </span>{" "}
              Anda?
            </h2>
            <p className="text-white/70 text-lg leading-relaxed mb-8">
              Isi form singkat ini dan tim kami akan langsung menghubungi Anda
              via WhatsApp. Atau, Anda juga bisa langsung menghubungi kami.
            </p>

            <div className="space-y-4">
              <div className="flex items-center gap-4 text-white/80">
                <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-accent" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                </div>
                <div>
                  <div className="text-sm text-white/50">WhatsApp</div>
                  {/* [Ganti dengan nomor asli] */}
                  <div className="font-semibold">0812-3456-7890</div>
                </div>
              </div>

              <div className="flex items-center gap-4 text-white/80">
                <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <div className="text-sm text-white/50">Jam Operasional</div>
                  <div className="font-semibold">24 Jam, Setiap Hari</div>
                </div>
              </div>

              <div className="flex items-center gap-4 text-white/80">
                <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <div className="text-sm text-white/50">Lokasi</div>
                  {/* [Ganti dengan alamat asli] */}
                  <div className="font-semibold">Kota Malang, Jawa Timur</div>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="bg-white rounded-3xl p-8 shadow-2xl">
            <h3 className="text-xl font-bold text-text-primary mb-1">
              Kirim Pesan
            </h3>
            <p className="text-text-secondary text-sm mb-6">
              Kami akan merespons dalam hitungan menit.
            </p>

            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              {/* Nama */}
              <div>
                <label htmlFor="lead-name" className="block text-sm font-semibold text-text-primary mb-1.5">
                  Nama Lengkap <span className="text-red-400">*</span>
                </label>
                <input
                  id="lead-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Masukkan nama Anda"
                  className={`w-full px-4 py-3 rounded-xl border bg-bg-warm text-text-primary placeholder:text-text-light focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all ${errors.name ? "border-red-400" : "border-gray-200"}`}
                />
                {errors.name && (
                  <p className="text-red-400 text-xs mt-1">{errors.name}</p>
                )}
              </div>

              {/* WhatsApp */}
              <div>
                <label htmlFor="lead-phone" className="block text-sm font-semibold text-text-primary mb-1.5">
                  Nomor WhatsApp <span className="text-red-400">*</span>
                </label>
                <input
                  id="lead-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="08xx-xxxx-xxxx"
                  className={`w-full px-4 py-3 rounded-xl border bg-bg-warm text-text-primary placeholder:text-text-light focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all ${errors.phone ? "border-red-400" : "border-gray-200"}`}
                />
                <p className="text-text-light text-xs mt-1">
                  Kami akan menghubungi Anda via WhatsApp
                </p>
                {errors.phone && (
                  <p className="text-red-400 text-xs mt-1">{errors.phone}</p>
                )}
              </div>

              {/* Kebutuhan */}
              <div>
                <label htmlFor="lead-message" className="block text-sm font-semibold text-text-primary mb-1.5">
                  Kebutuhan / Pesan
                </label>
                <textarea
                  id="lead-message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Contoh: Sewa Innova 3 hari untuk wisata ke Bromo"
                  rows={3}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-bg-warm text-text-primary placeholder:text-text-light focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all resize-none"
                />
                <p className="text-text-light text-xs mt-1">
                  Opsional — ceritakan kebutuhan Anda
                </p>
              </div>

              {/* Submit */}
              <button
                type="submit"
                id="lead-submit"
                className="w-full flex items-center justify-center gap-3 px-6 py-4 rounded-xl bg-accent hover:bg-accent-dark text-white font-bold text-lg shadow-lg hover:shadow-xl transition-all hover:-translate-y-0.5"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Hubungi Sekarang
              </button>

              <p className="text-center text-text-light text-xs">
                Data Anda aman dan hanya digunakan untuk menghubungi Anda.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
