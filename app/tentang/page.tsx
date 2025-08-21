import Link from "next/link"
import Card from "@/components/Card"
import Target from "@/components/icons/Target"
import Lightbulb from "@/components/icons/Lightbulb"
import CheckCircle from "@/components/icons/CheckCircle"
import Mail from "@/components/icons/Mail"
import Phone from "@/components/icons/Phone"

export default function TentangPage() {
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

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4">Tentang Sobat Dinas</h1>
          <p className="text-lg sm:text-xl text-blue-100 max-w-3xl mx-auto">
            Platform tryout SKD terpercaya untuk membantu ribuan pejuang CPNS dan Sekolah Kedinasan meraih impian mereka
          </p>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Visi Misi */}
        <section className="mb-12">
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="p-6 sm:p-8">
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Target className="w-8 h-8 text-blue-600" />
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900">Visi Kami</h2>
              </div>
              <p className="text-gray-600 text-center text-sm sm:text-base leading-relaxed">
                Menjadi platform edukasi digital terdepan yang membantu generasi muda Indonesia meraih cita-cita menjadi
                Aparatur Sipil Negara yang kompeten dan berintegritas.
              </p>
            </Card>

            <Card className="p-6 sm:p-8">
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Lightbulb className="w-8 h-8 text-green-600" />
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900">Misi Kami</h2>
              </div>
              <ul className="text-gray-600 space-y-2 text-sm sm:text-base">
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                  Menyediakan tryout SKD berkualitas tinggi
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                  Memberikan analisis mendalam untuk improvement
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                  Membangun komunitas pejuang CPNS yang solid
                </li>
              </ul>
            </Card>
          </div>
        </section>

        {/* Sejarah */}
        <section className="mb-12">
          <Card className="p-6 sm:p-8">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-6 text-center">Sejarah Sobat Dinas</h2>
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row items-start space-y-4 sm:space-y-0 sm:space-x-4">
                <div className="w-full sm:w-20 flex-shrink-0">
                  <div className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold text-center">
                    2022
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 mb-2">Awal Mula</h3>
                  <p className="text-gray-600 text-sm sm:text-base">
                    Sobat Dinas didirikan oleh tim yang terdiri dari alumni ASN dan praktisi pendidikan dengan visi
                    membantu calon ASN mempersiapkan diri dengan lebih baik.
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-start space-y-4 sm:space-y-0 sm:space-x-4">
                <div className="w-full sm:w-20 flex-shrink-0">
                  <div className="bg-green-600 text-white px-3 py-1 rounded-full text-sm font-semibold text-center">
                    2023
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 mb-2">Pengembangan Platform</h3>
                  <p className="text-gray-600 text-sm sm:text-base">
                    Meluncurkan platform digital dengan sistem CAT yang mirip dengan ujian asli BKN, dilengkapi dengan
                    bank soal HOTS terbaru.
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-start space-y-4 sm:space-y-0 sm:space-x-4">
                <div className="w-full sm:w-20 flex-shrink-0">
                  <div className="bg-purple-600 text-white px-3 py-1 rounded-full text-sm font-semibold text-center">
                    2024
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 mb-2">Ekspansi & Inovasi</h3>
                  <p className="text-gray-600 text-sm sm:text-base">
                    Melayani lebih dari 10,000 pengguna aktif dengan tingkat kelulusan 85% dan terus berinovasi dengan
                    fitur-fitur pembelajaran terbaru.
                  </p>
                </div>
              </div>
            </div>
          </Card>
        </section>

        {/* Tim */}
        <section className="mb-12">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-8 text-center">Tim Ahli Kami</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="p-6 text-center">
              <img
                src="/professional-headshot.png"
                alt="Budi Santoso"
                className="w-20 h-20 rounded-full mx-auto mb-4 object-cover"
              />
              <h3 className="font-semibold text-gray-900 mb-1">Budi Santoso, S.Kom.</h3>
              <p className="text-blue-600 text-sm mb-2">Ahli TIU & Praktisi ASN</p>
              <p className="text-gray-600 text-xs sm:text-sm">
                15+ tahun pengalaman di bidang teknologi informasi dan pengembangan soal TIU
              </p>
            </Card>

            <Card className="p-6 text-center">
              <img
                src="/professional-woman-headshot.png"
                alt="Siti Nurhaliza"
                className="w-20 h-20 rounded-full mx-auto mb-4 object-cover"
              />
              <h3 className="font-semibold text-gray-900 mb-1">Siti Nurhaliza, M.Pd.</h3>
              <p className="text-blue-600 text-sm mb-2">Pakar TWK & Sejarah</p>
              <p className="text-gray-600 text-xs sm:text-sm">
                Magister Pendidikan dengan spesialisasi sejarah Indonesia dan wawasan kebangsaan
              </p>
            </Card>

            <Card className="p-6 text-center sm:col-span-2 lg:col-span-1">
              <img
                src="/professional-man-headshot.png"
                alt="Dr. Rina Puspita"
                className="w-20 h-20 rounded-full mx-auto mb-4 object-cover"
              />
              <h3 className="font-semibold text-gray-900 mb-1">Dr. Rina Puspita, M.Psi.</h3>
              <p className="text-blue-600 text-sm mb-2">Spesialis TKP & Psikologi</p>
              <p className="text-gray-600 text-xs sm:text-sm">
                Doktor Psikologi dengan fokus penelitian pada tes kepribadian dan perilaku
              </p>
            </Card>
          </div>
        </section>

        {/* Kontak */}
        <section>
          <Card className="p-6 sm:p-8 text-center">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-6">Hubungi Kami</h2>
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="flex items-center justify-center space-x-3">
                <Mail className="w-5 h-5 text-blue-600" />
                <span className="text-gray-600 text-sm sm:text-base">support@sobatdinas.id</span>
              </div>
              <div className="flex items-center justify-center space-x-3">
                <Phone className="w-5 h-5 text-green-600" />
                <span className="text-gray-600 text-sm sm:text-base">+62 812-3456-7890</span>
              </div>
            </div>
          </Card>
        </section>
      </div>
    </div>
  )
}
