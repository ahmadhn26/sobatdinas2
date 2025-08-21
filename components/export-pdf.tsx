"use client"

import { Button } from "@/components/ui/button"
import { Download } from "lucide-react"

interface ExportPDFProps {
  data: any
  filename: string
  title: string
}

export function ExportPDF({ data, filename, title }: ExportPDFProps) {
  const handleExport = () => {
    // Create HTML content for PDF
    const htmlContent = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <title>${title}</title>
          <style>
            body { font-family: Arial, sans-serif; margin: 20px; }
            .header { text-align: center; margin-bottom: 30px; }
            .logo { font-size: 24px; font-weight: bold; color: #1e40af; }
            .title { font-size: 20px; margin: 10px 0; }
            .info-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin: 20px 0; }
            .info-card { border: 1px solid #e5e7eb; padding: 15px; border-radius: 8px; }
            .score-circle { width: 100px; height: 100px; border-radius: 50%; background: #1e40af; color: white; display: flex; align-items: center; justify-content: center; font-size: 24px; font-weight: bold; margin: 0 auto 20px; }
            .score-table { width: 100%; border-collapse: collapse; margin: 20px 0; }
            .score-table th, .score-table td { border: 1px solid #e5e7eb; padding: 10px; text-align: left; }
            .score-table th { background: #f9fafb; }
            .pass { color: #059669; font-weight: bold; }
            .fail { color: #dc2626; font-weight: bold; }
          </style>
        </head>
        <body>
          <div class="header">
            <div class="logo">Sobat Dinas</div>
            <div class="title">${title}</div>
            <p>Tanggal: ${new Date().toLocaleDateString("id-ID")}</p>
          </div>
          
          <div class="info-grid">
            <div class="info-card">
              <h3>Informasi Peserta</h3>
              <p><strong>Nama:</strong> ${data.userName || "Budi Santoso"}</p>
              <p><strong>Email:</strong> ${data.userEmail || "budi@gmail.com"}</p>
              <p><strong>Tryout:</strong> ${data.tryoutName || "Tryout SKD #1"}</p>
            </div>
            
            <div class="info-card">
              <h3>Skor Total</h3>
              <div class="score-circle">${data.totalScore || 425}</div>
              <p style="text-align: center;" class="${(data.totalScore || 425) >= 311 ? "pass" : "fail"}">
                ${(data.totalScore || 425) >= 311 ? "LULUS" : "TIDAK LULUS"}
              </p>
            </div>
          </div>
          
          <table class="score-table">
            <thead>
              <tr>
                <th>Materi</th>
                <th>Passing Grade</th>
                <th>Skor Anda</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>TWK (Tes Wawasan Kebangsaan)</td>
                <td>65</td>
                <td class="${(data.twkScore || 80) >= 65 ? "pass" : "fail"}">${data.twkScore || 80}</td>
                <td class="${(data.twkScore || 80) >= 65 ? "pass" : "fail"}">${(data.twkScore || 80) >= 65 ? "LULUS" : "TIDAK LULUS"}</td>
              </tr>
              <tr>
                <td>TIU (Tes Intelegensi Umum)</td>
                <td>80</td>
                <td class="${(data.tiuScore || 115) >= 80 ? "pass" : "fail"}">${data.tiuScore || 115}</td>
                <td class="${(data.tiuScore || 115) >= 80 ? "pass" : "fail"}">${(data.tiuScore || 115) >= 80 ? "LULUS" : "TIDAK LULUS"}</td>
              </tr>
              <tr>
                <td>TKP (Tes Karakteristik Pribadi)</td>
                <td>166</td>
                <td class="${(data.tkpScore || 157) >= 166 ? "pass" : "fail"}">${data.tkpScore || 157}</td>
                <td class="${(data.tkpScore || 157) >= 166 ? "pass" : "fail"}">${(data.tkpScore || 157) >= 166 ? "LULUS" : "TIDAK LULUS"}</td>
              </tr>
            </tbody>
          </table>
          
          <div style="margin-top: 40px; text-align: center; color: #6b7280; font-size: 12px;">
            <p>Dokumen ini digenerate otomatis oleh sistem Sobat Dinas</p>
            <p>© 2025 Sobat Dinas. All Rights Reserved.</p>
          </div>
        </body>
      </html>
    `

    // Create blob and download
    const blob = new Blob([htmlContent], { type: "text/html" })
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.href = url
    link.download = `${filename}.html`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)

    // Show success message
    alert("File berhasil didownload! Anda dapat membuka file HTML dan print ke PDF dari browser.")
  }

  return (
    <Button onClick={handleExport} variant="outline" size="sm">
      <Download className="w-4 h-4 mr-2" />
      Export PDF
    </Button>
  )
}
