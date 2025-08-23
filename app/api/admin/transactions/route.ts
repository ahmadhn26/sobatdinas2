import { NextResponse } from "next/server"
import { query } from "@/lib/mysql"

export async function GET() {
  try {
    const transactions = await query(`
      SELECT 
        t.id,
        t.user_id,
        t.package_id,
        u.name as user_name,
        u.email as user_email,
        p.name as package_name,
        t.amount,
        t.payment_method,
        t.payment_proof,
        t.status,
        t.created_at,
        t.updated_at
      FROM transactions t
      JOIN users u ON t.user_id = u.id
      JOIN packages p ON t.package_id = p.id
      ORDER BY t.created_at DESC
    `)

    return NextResponse.json(transactions)
  } catch (error) {
    console.error("Error fetching transactions:", error)
    return NextResponse.json({ error: "Failed to fetch transactions" }, { status: 500 })
  }
}

export async function PUT(request: Request) {
  try {
    const { id, status } = await request.json()

    await query("UPDATE transactions SET status = ?, updated_at = NOW() WHERE id = ?", [status, id])

    // If approved, activate user package
    if (status === "approved") {
      const transaction = await query("SELECT user_id, package_id FROM transactions WHERE id = ?", [id])

      if (transaction.length > 0) {
        const expiresAt = new Date()
        
        // Get package duration
        const packageInfo = await query("SELECT duration_months FROM packages WHERE id = ?", [transaction[0].package_id])
        if (packageInfo.length > 0) {
          expiresAt.setMonth(expiresAt.getMonth() + packageInfo[0].duration_months)
        } else {
          expiresAt.setMonth(expiresAt.getMonth() + 3) // Default 3 months
        }

        await query(
          `
          INSERT INTO user_packages (user_id, package_id, status, expires_at, created_at)
          VALUES (?, ?, 'active', ?, NOW())
          ON DUPLICATE KEY UPDATE status = 'active', expires_at = VALUES(expires_at), created_at = NOW()
        `,
          [transaction[0].user_id, transaction[0].package_id, expiresAt.toISOString().slice(0, 19).replace('T', ' ')],
        )
      }
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error updating transaction:", error)
    return NextResponse.json({ error: "Failed to update transaction" }, { status: 500 })
  }
}
