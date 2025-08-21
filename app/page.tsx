import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import {
  Monitor,
  Brain,
  BarChart3,
  Trophy,
  Star,
  CheckCircle,
  Phone,
  Mail,
  Instagram,
  Twitter,
  MessageCircle,
} from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header & Navigation */}
      <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
        <div className="container flex h-16 items-center justify-between px-4">
          <Link href="/" className="flex items-center space-x-2">
            <div className="h-8 w-8 rounded-lg bg-blue-600 flex items-center justify-center">
              <span className="text-white font-bold text-sm">SD</span>
            </div>
            <span className="font-bold text-xl text-blue-900">Sobat Dinas</span>
          </Link>

          <nav className="hidden md:flex items-center space-x-6">
            <Link href="#home" className="text-sm font-medium hover:text-blue-600 transition-colors">
              Beranda
            </Link>
            <Link href="#paket" className="text-sm font-medium hover:text-blue-600 transition-colors">
              Paket Tryout
            </Link>
            <Link href="#keunggulan" className="text-sm font-medium hover:text-blue-600 transition-colors">
              Keunggulan
            </Link>
            <Link href="#testimoni" className="text-sm font-medium hover:text-blue-600 transition-colors">
              Testimoni
            </Link>
            <Link href="#faq" className="text-sm font-medium hover:text-blue-600 transition-colors">
              FAQ
            </Link>
          </nav>

          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm" asChild>
              <Link href="/daftar">Daftar</Link>
            </Button>
            <Button size="sm" asChild>
              <Link href="/login">Masuk</Link>
            </Button>
          </div>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section id="home" className="py-12 md:py-24 lg:py-32">
          <div className="container px-4">
            <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
              <div className="flex flex-col justify-center space-y-6">
                <div className="space-y-4">
                  <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none text-blue-900">
                    Taklukkan SKD 2025, Wujudkan Mimpimu Jadi Abdi Negara!
                  </h1>
                  <p className="max-w-[600px] text-gray-600 md:text-xl">
                    Tryout SKD terakurat dengan sistem CAT, soal HOTS terbaru, dan analisis mendalam untuk sukses CPNS &
                    Sekolah Kedinasan.
                  </p>
                </div>
                <div className="flex flex-col gap-2 min-[400px]:flex-row">
                  <Button size="lg" asChild>
                    <Link href="/tryout-gratis">Coba Tryout Gratis</Link>
                  </Button>
                  <Button variant="outline" size="lg" asChild>
                    <Link href="#paket">Lihat Paket Tryout</Link>
                  </Button>
                </div>
              </div>
              <div className="mx-auto aspect-square overflow-hidden rounded-xl lg:order-last">
                <Image
                  src="/asn-officer-government.png"
                  width={600}
                  height={600}
                  alt="ASN Professional"
                  className="object-cover w-full h-full"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Keunggulan Section */}
        <section id="keunggulan" className="py-12 md:py-24 lg:py-32 bg-gray-50">
          <div className="container px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl text-blue-900 mb-4">
                Mengapa Memilih Sobat Dinas?
              </h2>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              <Card className="text-center">
                <CardHeader>
                  <div className="mx-auto h-12 w-12 rounded-lg bg-blue-100 flex items-center justify-center mb-4">
                    <Monitor className="h-6 w-6 text-blue-600" />
                  </div>
                  <CardTitle className="text-lg">Tryout Mirip Asli</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">Simulasi CAT BKN asli untuk latihan maksimal.</p>
                </CardContent>
              </Card>

              <Card className="text-center">
                <CardHeader>
                  <div className="mx-auto h-12 w-12 rounded-lg bg-blue-100 flex items-center justify-center mb-4">
                    <Brain className="h-6 w-6 text-blue-600" />
                  </div>
                  <CardTitle className="text-lg">Soal HOTS Terbaru</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">Ribuan soal TIU, TWK, TKP sesuai kisi-kisi 2025.</p>
                </CardContent>
              </Card>

              <Card className="text-center">
                <CardHeader>
                  <div className="mx-auto h-12 w-12 rounded-lg bg-blue-100 flex items-center justify-center mb-4">
                    <BarChart3 className="h-6 w-6 text-blue-600" />
                  </div>
                  <CardTitle className="text-lg">Analisis Mendalam</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">Pembahasan lengkap untuk pahami setiap kesalahan.</p>
                </CardContent>
              </Card>

              <Card className="text-center">
                <CardHeader>
                  <div className="mx-auto h-12 w-12 rounded-lg bg-blue-100 flex items-center justify-center mb-4">
                    <Trophy className="h-6 w-6 text-blue-600" />
                  </div>
                  <CardTitle className="text-lg">Peringkat Nasional</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">Bersaing dengan ribuan pejuang CASN se-Indonesia.</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Paket Tryout Section */}
        <section id="paket" className="py-12 md:py-24 lg:py-32">
          <div className="container px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl text-blue-900 mb-4">
                Pilih Paket Tryout SKD Terbaik untukmu
              </h2>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {/* Paket Hemat */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">Paket Hemat</CardTitle>
                  <div className="flex items-center space-x-2">
                    <span className="text-2xl font-bold text-blue-600">Rp150.000</span>
                    <span className="text-lg text-gray-500 line-through">Rp200.000</span>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <ul className="space-y-2">
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span className="text-sm">5x Tryout SKD Premium</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span className="text-sm">Masa aktif 3 bulan</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span className="text-sm">Peringkat per sesi</span>
                    </li>
                  </ul>
                  <Button className="w-full" asChild>
                    <Link href="/beli/hemat">Beli Paket Hemat</Link>
                  </Button>
                </CardContent>
              </Card>

              {/* Paket Rekomendasi */}
              <Card className="border-blue-500 relative">
                <Badge className="absolute -top-2 left-1/2 transform -translate-x-1/2 bg-blue-600">
                  Paling Populer
                </Badge>
                <CardHeader>
                  <CardTitle className="text-xl">Paket Rekomendasi</CardTitle>
                  <div className="flex items-center space-x-2">
                    <span className="text-2xl font-bold text-blue-600">Rp400.000</span>
                    <span className="text-lg text-gray-500 line-through">Rp500.000</span>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <ul className="space-y-2">
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span className="text-sm">15x Tryout SKD Premium</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span className="text-sm">Masa aktif 6 bulan</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span className="text-sm">Peringkat nasional</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span className="text-sm">Analisis kelemahan</span>
                    </li>
                  </ul>
                  <Button className="w-full" asChild>
                    <Link href="/beli/rekomendasi">Beli Paket Rekomendasi</Link>
                  </Button>
                </CardContent>
              </Card>

              {/* Paket Intensif */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">Paket Intensif</CardTitle>
                  <div className="flex items-center space-x-2">
                    <span className="text-2xl font-bold text-blue-600">Rp850.000</span>
                    <span className="text-lg text-gray-500 line-through">Rp1.000.000</span>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <ul className="space-y-2">
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span className="text-sm">30x Tryout SKD Premium</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span className="text-sm">5x Tryout SKB*</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span className="text-sm">Masa aktif 1 tahun</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span className="text-sm">Semua fitur premium</span>
                    </li>
                  </ul>
                  <Button className="w-full" asChild>
                    <Link href="/beli/intensif">Beli Paket Intensif</Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Testimoni Section */}
        <section id="testimoni" className="py-12 md:py-24 lg:py-32 bg-gray-50">
          <div className="container px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl text-blue-900 mb-4">
                Cerita Sukses Pejuang Sobat Dinas
              </h2>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              <Card>
                <CardHeader>
                  <div className="flex items-center space-x-4">
                    <Image
                      src="/professional-headshot.png"
                      width={60}
                      height={60}
                      alt="Andre Syahputra"
                      className="rounded-full"
                    />
                    <div>
                      <h3 className="font-semibold">Andre Syahputra</h3>
                      <p className="text-sm text-green-600 font-bold">Skor SKD: 462</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-gray-600 text-sm">
                    "Pembahasan Sobat Dinas membantu saya pahami kelemahan di TKP!"
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <div className="flex items-center space-x-4">
                    <Image
                      src="/professional-woman-headshot.png"
                      width={60}
                      height={60}
                      alt="Siti Nurhaliza"
                      className="rounded-full"
                    />
                    <div>
                      <h3 className="font-semibold">Siti Nurhaliza</h3>
                      <p className="text-sm text-green-600 font-bold">Skor SKD: 445</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-gray-600 text-sm">
                    "Soal-soalnya mirip banget sama ujian asli. Sangat membantu persiapan!"
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <div className="flex items-center space-x-4">
                    <Image
                      src="/professional-man-headshot.png"
                      width={60}
                      height={60}
                      alt="Budi Santoso"
                      className="rounded-full"
                    />
                    <div>
                      <h3 className="font-semibold">Budi Santoso</h3>
                      <p className="text-sm text-green-600 font-bold">Skor SKD: 478</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-gray-600 text-sm">
                    "Analisis mendalam setiap soal bikin saya paham konsep dengan baik."
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Tim Ahli Section */}
        <section className="py-12 md:py-24 lg:py-32">
          <div className="container px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl text-blue-900 mb-4">
                Soal Disusun oleh Ahli Terbaik
              </h2>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              <Card className="text-center">
                <CardHeader>
                  <Image
                    src="/professional-expert-headshot.png"
                    width={150}
                    height={150}
                    alt="Budi Santoso"
                    className="rounded-full mx-auto mb-4"
                  />
                  <CardTitle>Budi Santoso, S.Kom.</CardTitle>
                  <CardDescription>Ahli TIU & Praktisi ASN</CardDescription>
                </CardHeader>
              </Card>

              <Card className="text-center">
                <CardHeader>
                  <Image
                    src="/professional-woman-expert-headshot.png"
                    width={150}
                    height={150}
                    alt="Siti Nurhaliza"
                    className="rounded-full mx-auto mb-4"
                  />
                  <CardTitle>Siti Nurhaliza, M.Pd.</CardTitle>
                  <CardDescription>Pakar TWK & Sejarah</CardDescription>
                </CardHeader>
              </Card>

              <Card className="text-center">
                <CardHeader>
                  <Image
                    src="/professional-doctor-headshot.png"
                    width={150}
                    height={150}
                    alt="Dr. Rina Puspita"
                    className="rounded-full mx-auto mb-4"
                  />
                  <CardTitle>Dr. Rina Puspita, M.Psi.</CardTitle>
                  <CardDescription>Spesialis TKP & Psikologi</CardDescription>
                </CardHeader>
              </Card>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section id="faq" className="py-12 md:py-24 lg:py-32 bg-gray-50">
          <div className="container px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl text-blue-900 mb-4">
                Pertanyaan yang Sering Diajukan
              </h2>
            </div>
            <div className="max-w-3xl mx-auto">
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="item-1">
                  <AccordionTrigger>Apa bedanya tryout gratis dan premium?</AccordionTrigger>
                  <AccordionContent>
                    Tryout gratis memberikan akses terbatas dengan 1 sesi tryout, sedangkan premium memberikan akses
                    penuh dengan analisis mendalam, peringkat nasional, dan pembahasan lengkap.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-2">
                  <AccordionTrigger>Bagaimana sistem penilaian dan passing grade?</AccordionTrigger>
                  <AccordionContent>
                    Sistem penilaian mengikuti standar CAT BKN: TIU/TWK (benar +5, salah 0), TKP (skor 1-5). Passing
                    grade: TWK 65, TIU 80, TKP 166.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-3">
                  <AccordionTrigger>Apakah soal sesuai kisi-kisi CAT BKN 2025?</AccordionTrigger>
                  <AccordionContent>
                    Ya, semua soal disusun berdasarkan kisi-kisi terbaru CAT BKN 2025 dan telah direview oleh tim ahli
                    berpengalaman.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-4">
                  <AccordionTrigger>Berapa lama paket aktif setelah pembelian?</AccordionTrigger>
                  <AccordionContent>
                    Masa aktif bervariasi: Paket Hemat (3 bulan), Paket Rekomendasi (6 bulan), Paket Intensif (1 tahun).
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-5">
                  <AccordionTrigger>Bagaimana cara melihat peringkat nasional?</AccordionTrigger>
                  <AccordionContent>
                    Setelah menyelesaikan tryout, Anda dapat melihat peringkat nasional di halaman hasil atau menu
                    Leaderboard di dashboard.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-6">
                  <AccordionTrigger>Apa saja metode pembayaran yang tersedia?</AccordionTrigger>
                  <AccordionContent>
                    Kami menerima pembayaran melalui transfer bank, e-wallet (OVO, GoPay, DANA), dan virtual account
                    dari berbagai bank.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-12 md:py-24 lg:py-32 bg-blue-600">
          <div className="container px-4">
            <div className="text-center space-y-6">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl text-white">
                Siap Menjadi Abdi Negara Terbaik?
              </h2>
              <p className="max-w-2xl mx-auto text-blue-100 md:text-xl">
                Bergabunglah dengan ribuan pejuang CASN lainnya dan raih impianmu menjadi ASN dengan persiapan terbaik
                dari Sobat Dinas.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" variant="secondary" asChild>
                  <Link href="/daftar">Daftar Sekarang</Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="text-white border-white hover:bg-white hover:text-blue-600 bg-transparent"
                  asChild
                >
                  <Link href="#paket">Lihat Paket</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-blue-900 text-white py-12">
        <div className="container px-4">
          <div className="grid gap-8 md:grid-cols-4">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <div className="h-8 w-8 rounded-lg bg-white flex items-center justify-center">
                  <span className="text-blue-900 font-bold text-sm">SD</span>
                </div>
                <span className="font-bold text-xl">Sobat Dinas</span>
              </div>
              <p className="text-blue-200 text-sm">
                Platform tryout SKD terpercaya untuk sukses CPNS & Sekolah Kedinasan.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="font-semibold">Kontak</h3>
              <div className="space-y-2 text-sm">
                <div className="flex items-center space-x-2">
                  <Mail className="h-4 w-4" />
                  <span>support@sobatdinas.id</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Phone className="h-4 w-4" />
                  <span>+62 812-3456-7890</span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-semibold">Halaman</h3>
              <div className="space-y-2 text-sm">
                <Link href="/tentang" className="block hover:text-blue-300 transition-colors">
                  Tentang Kami
                </Link>
                <Link href="/syarat" className="block hover:text-blue-300 transition-colors">
                  Syarat & Ketentuan
                </Link>
                <Link href="/privasi" className="block hover:text-blue-300 transition-colors">
                  Kebijakan Privasi
                </Link>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-semibold">Media Sosial</h3>
              <div className="flex space-x-4">
                <Link href="#" className="hover:text-blue-300 transition-colors">
                  <Instagram className="h-5 w-5" />
                </Link>
                <Link href="#" className="hover:text-blue-300 transition-colors">
                  <MessageCircle className="h-5 w-5" />
                </Link>
                <Link href="#" className="hover:text-blue-300 transition-colors">
                  <Twitter className="h-5 w-5" />
                </Link>
              </div>
            </div>
          </div>

          <div className="border-t border-blue-800 mt-8 pt-8 text-center text-sm text-blue-200">
            <p>&copy; 2025 Sobat Dinas. All Rights Reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
