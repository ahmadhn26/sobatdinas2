import { NextResponse } from "next/server"
import { query } from "@/lib/mysql"

export async function GET() {
  try {
    const transactions = await query(`
      SELECT 
        t.id,
        u.name as nama,
        u.email,
        t.package_name as paket,
        t.amount as jumlah,
        t.created_at as tanggal,
        t.payment_proof as bukti,
        t.status,
        t.payment_method as metode
      FROM transactions t
      JOIN users u ON t.user_id = u.id
      ORDER BY t.created_at DESC
    `)

    return NextResponse.json(transactions)
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch transactions" }, { status: 500 })
  }
}

export async function PUT(request: Request) {
  try {
    const { id, status } = await request.json()

    await query("UPDATE transactions SET status = ?, updated_at = NOW() WHERE id = ?", [status, id])

    // If approved, activate user package
    if (status === "approved") {
      const transaction = await query("SELECT user_id, package_name FROM transactions WHERE id = ?", [id])

      if (transaction.length > 0) {
        await query(
          `
          INSERT INTO user_packages (user_id, package_name, status, created_at)
          VALUES (?, ?, 'active', NOW())
          ON DUPLICATE KEY UPDATE status = 'active', created_at = NOW()
        `,
          [transaction[0].user_id, transaction[0].package_name],
        )
      }
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json({ error: "Failed to update transaction" }, { status: 500 })
  }
}
