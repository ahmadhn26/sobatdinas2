"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { ArrowLeft, Search, MessageCircle, Phone, Mail, HelpCircle } from "lucide-react"
import Link from "next/link"

const faqData = [
  {
    id: "1",
    question: "Apa bedanya tryout gratis dan premium?",
    answer:
      "Tryout gratis memberikan akses terbatas dengan 1-2 sesi tryout dan pembahasan dasar. Tryout premium memberikan akses penuh dengan multiple sesi, analisis mendalam, peringkat nasional, dan pembahasan lengkap dari tim ahli.",
  },
  {
    id: "2",
    question: "Bagaimana sistem penilaian dan passing grade?",
    answer:
      "Sistem penilaian menggunakan standar CAT BKN 2025: TIU/TWK (Benar +5, Salah 0), TKP (Skor 1-5). Passing grade: TWK minimal 65, TIU minimal 80, TKP minimal 166. Total skor dihitung dari penjumlahan ketiga komponen.",
  },
  {
    id: "3",
    question: "Apakah soal sesuai kisi-kisi CAT BKN 2025?",
    answer:
      "Ya, semua soal disusun berdasarkan kisi-kisi terbaru CAT BKN 2025 oleh tim ahli berpengalaman. Soal mencakup materi TWK (Pancasila, UUD 1945, NKRI, Bhinneka Tunggal Ika), TIU (Verbal, Numerik, Figural), dan TKP (Pelayanan Publik, Jejaring Kerja, Sosial Budaya, dll).",
  },
  {
    id: "4",
    question: "Berapa lama paket aktif setelah pembelian?",
    answer:
      "Masa aktif bervariasi per paket: Paket Hemat (3 bulan), Paket Rekomendasi (6 bulan), Paket Intensif (1 tahun). Masa aktif dimulai sejak pembayaran diverifikasi dan dapat diperpanjang dengan membeli paket tambahan.",
  },
  {
    id: "5",
    question: "Bagaimana cara melihat peringkat nasional?",
    answer:
      "Setelah menyelesaikan tryout, Anda dapat melihat peringkat di menu 'Leaderboard' pada dashboard. Peringkat ditampilkan per sesi tryout dan dapat difilter berdasarkan tryout tertentu. Posisi Anda akan disorot untuk memudahkan identifikasi.",
  },
  {
    id: "6",
    question: "Apa saja metode pembayaran yang tersedia?",
    answer:
      "Kami menerima pembayaran melalui: Transfer Bank (BCA, Mandiri, BRI, BNI), E-Wallet (GoPay, OVO, DANA, ShopeePay), Virtual Account, dan QRIS. Setelah pembayaran, upload bukti transfer untuk verifikasi otomatis.",
  },
  {
    id: "7",
    question: "Bagaimana jika mengalami kendala teknis saat ujian?",
    answer:
      "Jika mengalami kendala: 1) Pastikan koneksi internet stabil, 2) Gunakan browser Chrome terbaru, 3) Refresh halaman jika loading lama, 4) Jawaban tersimpan otomatis setiap 30 detik. Jika masalah berlanjut, hubungi support segera.",
  },
  {
    id: "8",
    question: "Bisakah mengulang tryout yang sama?",
    answer:
      "Ya, Anda dapat mengulang tryout yang sama selama masa paket masih aktif. Namun, skor terbaik yang akan dicatat dalam riwayat dan peringkat. Setiap pengulangan akan mengurangi kuota sesi tryout dalam paket Anda.",
  },
]

export default function BantuanPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })

  const filteredFAQ = faqData.filter(
    (item) =>
      item.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.answer.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const handleSubmitContact = () => {
    if (contactForm.name && contactForm.email && contactForm.subject && contactForm.message) {
      alert("Pesan Anda telah dikirim! Tim support akan merespons dalam 1x24 jam.")
      setContactForm({ name: "", email: "", subject: "", message: "" })
    } else {
      alert("Mohon lengkapi semua field yang diperlukan.")
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <Link href="/">
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Kembali
                </Button>
              </Link>
              <h1 className="text-2xl font-bold text-blue-600">Bantuan & FAQ</h1>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <HelpCircle className="w-16 h-16 text-blue-600 mx-auto mb-4" />
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Ada yang bisa kami bantu?</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Temukan jawaban untuk pertanyaan umum atau hubungi tim support kami untuk bantuan lebih lanjut.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* FAQ Section */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Pertanyaan yang Sering Diajukan</CardTitle>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input
                    placeholder="Cari pertanyaan..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </CardHeader>
              <CardContent>
                <Accordion type="single" collapsible className="space-y-2">
                  {filteredFAQ.map((item) => (
                    <AccordionItem key={item.id} value={item.id} className="border rounded-lg px-4">
                      <AccordionTrigger className="text-left hover:no-underline">{item.question}</AccordionTrigger>
                      <AccordionContent className="text-gray-600 pb-4">{item.answer}</AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>

                {filteredFAQ.length === 0 && (
                  <div className="text-center py-8">
                    <p className="text-gray-500">Tidak ada FAQ yang cocok dengan pencarian Anda.</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Contact Section */}
          <div className="space-y-6">
            {/* Quick Contact */}
            <Card>
              <CardHeader>
                <CardTitle>Kontak Cepat</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg">
                  <Phone className="w-5 h-5 text-green-600" />
                  <div>
                    <p className="font-medium text-green-900">WhatsApp</p>
                    <p className="text-sm text-green-700">+62 812-3456-7890</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg">
                  <Mail className="w-5 h-5 text-blue-600" />
                  <div>
                    <p className="font-medium text-blue-900">Email Support</p>
                    <p className="text-sm text-blue-700">support@sobatdinas.id</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3 p-3 bg-purple-50 rounded-lg">
                  <MessageCircle className="w-5 h-5 text-purple-600" />
                  <div>
                    <p className="font-medium text-purple-900">Live Chat</p>
                    <p className="text-sm text-purple-700">Senin-Jumat, 09:00-17:00</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Contact Form */}
            <Card>
              <CardHeader>
                <CardTitle>Kirim Pesan</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium">Nama Lengkap</label>
                  <Input
                    value={contactForm.name}
                    onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                    placeholder="Masukkan nama Anda"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium">Email</label>
                  <Input
                    type="email"
                    value={contactForm.email}
                    onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                    placeholder="email@example.com"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium">Subjek</label>
                  <Input
                    value={contactForm.subject}
                    onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                    placeholder="Topik pertanyaan"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium">Pesan</label>
                  <Textarea
                    value={contactForm.message}
                    onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                    placeholder="Jelaskan pertanyaan atau kendala Anda..."
                    rows={4}
                  />
                </div>

                <Button onClick={handleSubmitContact} className="w-full">
                  <MessageCircle className="w-4 h-4 mr-2" />
                  Kirim Pesan
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
