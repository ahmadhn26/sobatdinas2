import Link from "next/link"
export default function KebijakanPrivasiPage() {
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
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">Kebijakan Privasi</h1>
          <p className="text-gray-600 mb-8 text-sm sm:text-base">Terakhir diperbarui: 1 Januari 2025</p>

          <div className="prose prose-sm sm:prose max-w-none">
            <section className="mb-8">
              <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-4">1. Pendahuluan</h2>
              <p className="text-gray-600 mb-4 text-sm sm:text-base leading-relaxed">
                Sobat Dinas berkomitmen untuk melindungi privasi dan keamanan data pribadi pengguna. Kebijakan privasi
                ini menjelaskan bagaimana kami mengumpulkan, menggunakan, dan melindungi informasi Anda saat menggunakan
                layanan kami.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-4">2. Informasi yang Kami Kumpulkan</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="font-medium text-gray-900 mb-2 text-sm sm:text-base">2.1 Informasi Pribadi</h3>
                  <ul className="list-disc list-inside text-gray-600 space-y-1 text-sm sm:text-base ml-4">
                    <li>Nama lengkap</li>
                    <li>Alamat email</li>
                    <li>Nomor telepon/WhatsApp</li>
                    <li>Informasi pembayaran (dienkripsi)</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-medium text-gray-900 mb-2 text-sm sm:text-base">2.2 Informasi Penggunaan</h3>
                  <ul className="list-disc list-inside text-gray-600 space-y-1 text-sm sm:text-base ml-4">
                    <li>Hasil tryout dan skor</li>
                    <li>Waktu dan durasi penggunaan</li>
                    <li>Perangkat dan browser yang digunakan</li>
                    <li>Alamat IP dan lokasi umum</li>
                  </ul>
                </div>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-4">
                3. Cara Kami Menggunakan Informasi
              </h2>
              <p className="text-gray-600 mb-4 text-sm sm:text-base leading-relaxed">
                Informasi yang kami kumpulkan digunakan untuk:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2 text-sm sm:text-base ml-4">
                <li>Menyediakan dan meningkatkan layanan tryout</li>
                <li>Memproses pembayaran dan mengelola akun</li>
                <li>Mengirim notifikasi dan update penting</li>
                <li>Menganalisis performa dan memberikan rekomendasi</li>
                <li>Mencegah penipuan dan menjaga keamanan</li>
                <li>Mematuhi kewajiban hukum</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-4">4. Berbagi Informasi</h2>
              <p className="text-gray-600 mb-4 text-sm sm:text-base leading-relaxed">
                Kami tidak menjual atau menyewakan informasi pribadi Anda kepada pihak ketiga. Informasi hanya dibagikan
                dalam situasi berikut:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2 text-sm sm:text-base ml-4">
                <li>Dengan persetujuan eksplisit dari Anda</li>
                <li>Kepada penyedia layanan yang membantu operasional kami</li>
                <li>Untuk mematuhi kewajiban hukum atau perintah pengadilan</li>
                <li>Dalam situasi darurat untuk melindungi keselamatan</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-4">5. Keamanan Data</h2>
              <p className="text-gray-600 mb-4 text-sm sm:text-base leading-relaxed">
                Kami menerapkan langkah-langkah keamanan teknis dan organisasi untuk melindungi data Anda, termasuk:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2 text-sm sm:text-base ml-4">
                <li>Enkripsi data saat transmisi dan penyimpanan</li>
                <li>Akses terbatas hanya untuk personel yang berwenang</li>
                <li>Monitoring keamanan sistem secara berkala</li>
                <li>Backup data secara rutin</li>
                <li>Sertifikat SSL untuk semua komunikasi</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-4">6. Hak Pengguna</h2>
              <p className="text-gray-600 mb-4 text-sm sm:text-base leading-relaxed">Anda memiliki hak untuk:</p>
              <ul className="list-disc list-inside text-gray-600 space-y-2 text-sm sm:text-base ml-4">
                <li>Mengakses dan memperbarui informasi pribadi</li>
                <li>Meminta penghapusan data (dengan batasan tertentu)</li>
                <li>Membatasi pemrosesan data</li>
                <li>Memindahkan data ke layanan lain</li>
                <li>Menarik persetujuan kapan saja</li>
                <li>Mengajukan keluhan kepada otoritas perlindungan data</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-4">
                7. Cookies dan Teknologi Pelacakan
              </h2>
              <p className="text-gray-600 mb-4 text-sm sm:text-base leading-relaxed">
                Kami menggunakan cookies dan teknologi serupa untuk:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2 text-sm sm:text-base ml-4">
                <li>Menjaga sesi login Anda</li>
                <li>Mengingat preferensi dan pengaturan</li>
                <li>Menganalisis penggunaan website</li>
                <li>Meningkatkan pengalaman pengguna</li>
              </ul>
              <p className="text-gray-600 mt-4 text-sm sm:text-base leading-relaxed">
                Anda dapat mengatur browser untuk menolak cookies, namun beberapa fitur mungkin tidak berfungsi optimal.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-4">8. Penyimpanan Data</h2>
              <p className="text-gray-600 mb-4 text-sm sm:text-base leading-relaxed">
                Data pribadi akan disimpan selama akun Anda aktif atau seperlunya untuk menyediakan layanan. Data akan
                dihapus setelah:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2 text-sm sm:text-base ml-4">
                <li>Akun dihapus oleh pengguna</li>
                <li>Tidak ada aktivitas selama 3 tahun</li>
                <li>Permintaan penghapusan dari pengguna</li>
                <li>Kewajiban hukum untuk menyimpan berakhir</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-4">9. Perubahan Kebijakan</h2>
              <p className="text-gray-600 mb-4 text-sm sm:text-base leading-relaxed">
                Kami dapat memperbarui kebijakan privasi ini dari waktu ke waktu. Perubahan signifikan akan
                diberitahukan melalui email atau notifikasi di platform. Tanggal "Terakhir diperbarui" di bagian atas
                akan diubah sesuai revisi terbaru.
              </p>
            </section>

            <section>
              <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-4">10. Hubungi Kami</h2>
              <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                Jika Anda memiliki pertanyaan tentang kebijakan privasi ini atau ingin menggunakan hak-hak Anda, silakan
                hubungi kami:
              </p>
              <div className="mt-4 space-y-2">
                <p className="text-gray-600 text-sm sm:text-base">Email: privacy@sobatdinas.id</p>
                <p className="text-gray-600 text-sm sm:text-base">WhatsApp: +62 812-3456-7890</p>
                <p className="text-gray-600 text-sm sm:text-base">Alamat: Jl. Merdeka No. 123, Jakarta Pusat</p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  )
}
