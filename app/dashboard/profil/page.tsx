"use client"

import { useAuth } from "@/contexts/auth-context"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ArrowLeft, Save, User, Lock, Phone, Mail } from "lucide-react"
import Link from "next/link"

export default function ProfilUser() {
  const { user } = useAuth()
  const router = useRouter()

  const [profileData, setProfileData] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: "+62812345678",
    registeredAt: "2025-01-01",
  })

  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  })

  const [showPassword, setShowPassword] = useState({
    current: false,
    new: false,
    confirm: false,
  })

  useEffect(() => {
    if (!user || user.role !== "user") {
      router.push("/login")
    }
  }, [user, router])

  if (!user || user.role !== "user") {
    return <div>Loading...</div>
  }

  const handleSaveProfile = () => {
    alert("Profil berhasil diperbarui!")
  }

  const handleChangePassword = () => {
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      alert("Password baru dan konfirmasi password tidak cocok!")
      return
    }
    if (passwordData.newPassword.length < 8) {
      alert("Password baru minimal 8 karakter!")
      return
    }
    alert("Password berhasil diubah!")
    setPasswordData({ currentPassword: "", newPassword: "", confirmPassword: "" })
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <Link href="/dashboard">
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Kembali
                </Button>
              </Link>
              <h1 className="text-2xl font-bold text-blue-600">Profil Saya</h1>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Profile Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <User className="w-5 h-5 mr-2" />
                Informasi Profil
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <label className="text-sm font-medium">Nama Lengkap</label>
                <Input
                  value={profileData.name}
                  onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                  className="mt-1"
                />
              </div>

              <div>
                <label className="text-sm font-medium">Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input
                    value={profileData.email}
                    onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                    className="pl-10 mt-1"
                    type="email"
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium">Nomor WhatsApp</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input
                    value={profileData.phone}
                    onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                    className="pl-10 mt-1"
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium">Tanggal Bergabung</label>
                <Input
                  value={new Date(profileData.registeredAt).toLocaleDateString("id-ID")}
                  disabled
                  className="mt-1 bg-gray-50"
                />
              </div>

              <Button onClick={handleSaveProfile} className="w-full">
                <Save className="w-4 h-4 mr-2" />
                Simpan Profil
              </Button>
            </CardContent>
          </Card>

          {/* Change Password */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Lock className="w-5 h-5 mr-2" />
                Ubah Password
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <label className="text-sm font-medium">Password Saat Ini</label>
                <div className="relative">
                  <Input
                    type={showPassword.current ? "text" : "password"}
                    value={passwordData.currentPassword}
                    onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })}
                    className="mt-1"
                    placeholder="Masukkan password saat ini"
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-2 top-1/2 transform -translate-y-1/2"
                    onClick={() => setShowPassword({ ...showPassword, current: !showPassword.current })}
                  >
                    {showPassword.current ? "Hide" : "Show"}
                  </Button>
                </div>
              </div>

              <div>
                <label className="text-sm font-medium">Password Baru</label>
                <div className="relative">
                  <Input
                    type={showPassword.new ? "text" : "password"}
                    value={passwordData.newPassword}
                    onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
                    className="mt-1"
                    placeholder="Minimal 8 karakter"
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-2 top-1/2 transform -translate-y-1/2"
                    onClick={() => setShowPassword({ ...showPassword, new: !showPassword.new })}
                  >
                    {showPassword.new ? "Hide" : "Show"}
                  </Button>
                </div>
              </div>

              <div>
                <label className="text-sm font-medium">Konfirmasi Password Baru</label>
                <div className="relative">
                  <Input
                    type={showPassword.confirm ? "text" : "password"}
                    value={passwordData.confirmPassword}
                    onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })}
                    className="mt-1"
                    placeholder="Ulangi password baru"
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-2 top-1/2 transform -translate-y-1/2"
                    onClick={() => setShowPassword({ ...showPassword, confirm: !showPassword.confirm })}
                  >
                    {showPassword.confirm ? "Hide" : "Show"}
                  </Button>
                </div>
              </div>

              <div className="bg-yellow-50 p-4 rounded-lg">
                <h4 className="font-medium text-yellow-900 mb-2">Tips Keamanan Password</h4>
                <ul className="text-sm text-yellow-700 space-y-1">
                  <li>• Gunakan minimal 8 karakter</li>
                  <li>• Kombinasikan huruf besar, kecil, angka, dan simbol</li>
                  <li>• Jangan gunakan informasi pribadi</li>
                  <li>• Ubah password secara berkala</li>
                </ul>
              </div>

              <Button onClick={handleChangePassword} className="w-full">
                <Lock className="w-4 h-4 mr-2" />
                Ubah Password
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Account Statistics */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Statistik Akun</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">5</div>
                <div className="text-sm text-gray-600">Tryout Dikerjakan</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">425</div>
                <div className="text-sm text-gray-600">Rata-rata Skor</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">#52</div>
                <div className="text-sm text-gray-600">Peringkat Terbaik</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-600">15</div>
                <div className="text-sm text-gray-600">Paket Tersisa</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
