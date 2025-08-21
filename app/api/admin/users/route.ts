import { NextResponse } from "next/server"
import { query } from "@/lib/mysql"

export async function GET() {
  try {
    const users = await query(`
      SELECT 
        u.id,
        u.name,
        u.email,
        u.phone,
        u.created_at as registeredAt,
        COALESCE(up.package_name, '-') as activePackage,
        u.status,
        u.role
      FROM users u
      LEFT JOIN user_packages up ON u.id = up.user_id AND up.status = 'active'
      WHERE u.role = 'user'
      ORDER BY u.created_at DESC
    `)

    return NextResponse.json(users)
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch users" }, { status: 500 })
  }
}

export async function PUT(request: Request) {
  try {
    const { id, name, email, phone, status } = await request.json()

    await query("UPDATE users SET name = ?, email = ?, phone = ?, status = ? WHERE id = ?", [
      name,
      email,
      phone,
      status,
      id,
    ])

    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json({ error: "Failed to update user" }, { status: 500 })
  }
}

export async function DELETE(request: Request) {
  try {
    const { id } = await request.json()

    await query("DELETE FROM users WHERE id = ?", [id])

    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json({ error: "Failed to delete user" }, { status: 500 })
  }
}
