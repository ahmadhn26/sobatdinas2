import Link from "next/link"
export default function SyaratKetentuanPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">SD</span>
              </div>
              <span className="font-bold text-lg sm:text-xl text-gray-900">Sobat Dinas</span>
            </Link>
            <Link href="/" className="text-blue-600 hover:text-blue-700 text-sm sm:text-base">
              Kembali ke Beranda
            </Link>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="bg-white rounded-lg shadow-sm p-6 sm:p-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">Syarat & Ketentuan</h1>
          <p className="text-gray-600 mb-8 text-sm sm:text-base">Terakhir diperbarui: 1 Januari 2025</p>

          <div className="prose prose-sm sm:prose max-w-none">
            <section className="mb-8">
              <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-4">1. Penerimaan Syarat</h2>
              <p className="text-gray-600 mb-4 text-sm sm:text-base leading-relaxed">
                Dengan mengakses dan menggunakan platform Sobat Dinas, Anda menyetujui untuk terikat oleh syarat dan
                ketentuan ini. Jika Anda tidak setuju dengan syarat ini, mohon untuk tidak menggunakan layanan kami.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-4">2. Definisi Layanan</h2>
              <p className="text-gray-600 mb-4 text-sm sm:text-base leading-relaxed">
                Sobat Dinas adalah platform digital yang menyediakan layanan tryout Seleksi Kompetensi Dasar (SKD) untuk
                persiapan CPNS dan Sekolah Kedinasan. Layanan meliputi:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2 text-sm sm:text-base ml-4">
                <li>Tryout SKD dengan sistem Computer Assisted Test (CAT)</li>
                <li>Bank soal TIU, TWK, dan TKP terbaru</li>
                <li>Analisis hasil dan pembahasan soal</li>
                <li>Peringkat nasional dan progress tracking</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-4">3. Registrasi dan Akun</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="font-medium text-gray-900 mb-2 text-sm sm:text-base">3.1 Persyaratan Registrasi</h3>
                  <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                    Untuk menggunakan layanan kami, Anda harus berusia minimal 17 tahun dan memberikan informasi yang
                    akurat dan lengkap saat registrasi.
                  </p>
                </div>
                <div>
                  <h3 className="font-medium text-gray-900 mb-2 text-sm sm:text-base">3.2 Keamanan Akun</h3>
                  <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                    Anda bertanggung jawab untuk menjaga kerahasiaan password dan semua aktivitas yang terjadi di akun
                    Anda.
                  </p>
                </div>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-4">4. Penggunaan Layanan</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="font-medium text-gray-900 mb-2 text-sm sm:text-base">4.1 Penggunaan yang Diizinkan</h3>
                  <ul className="list-disc list-inside text-gray-600 space-y-1 text-sm sm:text-base ml-4">
                    <li>Mengikuti tryout sesuai paket yang dibeli</li>
                    <li>Mengakses materi pembelajaran dan pembahasan</li>
                    <li>Melihat hasil dan analisis performa</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-medium text-gray-900 mb-2 text-sm sm:text-base">4.2 Penggunaan yang Dilarang</h3>
                  <ul className="list-disc list-inside text-gray-600 space-y-1 text-sm sm:text-base ml-4">
                    <li>Menyalin, mendistribusikan, atau menjual konten tanpa izin</li>
                    <li>Menggunakan bot atau script otomatis</li>
                    <li>Berbagi akun dengan orang lain</li>
                    <li>Melakukan aktivitas yang dapat merusak sistem</li>
                  </ul>
                </div>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-4">5. Pembayaran dan Refund</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="font-medium text-gray-900 mb-2 text-sm sm:text-base">5.1 Pembayaran</h3>
                  <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                    Semua pembayaran harus dilakukan sesuai dengan harga yang tercantum. Akses layanan akan diberikan
                    setelah pembayaran terverifikasi.
                  </p>
                </div>
                <div>
                  <h3 className="font-medium text-gray-900 mb-2 text-sm sm:text-base">5.2 Kebijakan Refund</h3>
                  <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                    Refund dapat diberikan dalam waktu 7 hari setelah pembelian dengan syarat belum menggunakan lebih
                    dari 20% dari paket yang dibeli.
                  </p>
                </div>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-4">6. Hak Kekayaan Intelektual</h2>
              <p className="text-gray-600 mb-4 text-sm sm:text-base leading-relaxed">
                Semua konten, termasuk soal, pembahasan, dan materi pembelajaran adalah milik Sobat Dinas dan dilindungi
                oleh hak cipta. Pengguna tidak diizinkan untuk menyalin atau mendistribusikan konten tanpa izin
                tertulis.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-4">7. Batasan Tanggung Jawab</h2>
              <p className="text-gray-600 mb-4 text-sm sm:text-base leading-relaxed">
                Sobat Dinas tidak bertanggung jawab atas kerugian yang timbul dari penggunaan layanan, termasuk namun
                tidak terbatas pada kegagalan dalam ujian CPNS atau Sekolah Kedinasan. Layanan kami hanya sebagai alat
                bantu persiapan.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-4">8. Perubahan Syarat</h2>
              <p className="text-gray-600 mb-4 text-sm sm:text-base leading-relaxed">
                Kami berhak mengubah syarat dan ketentuan ini sewaktu-waktu. Perubahan akan diberitahukan melalui email
                atau notifikasi di platform. Penggunaan berkelanjutan setelah perubahan dianggap sebagai persetujuan
                terhadap syarat baru.
              </p>
            </section>

            <section>
              <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-4">9. Kontak</h2>
              <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                Jika Anda memiliki pertanyaan tentang syarat dan ketentuan ini, silakan hubungi kami di:
              </p>
              <div className="mt-4 space-y-2">
                <p className="text-gray-600 text-sm sm:text-base">Email: support@sobatdinas.id</p>
                <p className="text-gray-600 text-sm sm:text-base">WhatsApp: +62 812-3456-7890</p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  )
}
