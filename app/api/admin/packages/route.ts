import { NextResponse } from "next/server"
import { query } from "@/lib/mysql"

export async function GET() {
  try {
    const packages = await query(`
      SELECT 
        p.*,
        COUNT(s.id) as sessions_count
      FROM packages p
      LEFT JOIN sessions s ON p.id = s.package_id AND s.status = 'active'
      WHERE p.status = 'active'
      GROUP BY p.id
      ORDER BY p.price ASC
    `)

    // Parse JSON features
    const packagesWithParsedFeatures = packages.map((pkg: any) => ({
      ...pkg,
      features: typeof pkg.features === 'string' ? JSON.parse(pkg.features) : pkg.features
    }))

    return NextResponse.json(packagesWithParsedFeatures)
  } catch (error) {
    console.error("Error fetching packages:", error)
    return NextResponse.json({ error: "Failed to fetch packages" }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const { name, price, discount_price, features, session_count, duration_months, status } = await request.json()

    const result = await query(
      "INSERT INTO packages (name, price, discount_price, features, session_count, duration_months, status) VALUES (?, ?, ?, ?, ?, ?, ?)",
      [name, price, discount_price, JSON.stringify(features), session_count, duration_months, status || "active"]
    )

    return NextResponse.json({ success: true, id: result.insertId })
  } catch (error) {
    console.error("Error creating package:", error)
    return NextResponse.json({ error: "Failed to create package" }, { status: 500 })
  }
}

export async function PUT(request: Request) {
  try {
    const { id, name, price, discount_price, features, session_count, duration_months, status } = await request.json()

    await query(
      "UPDATE packages SET name = ?, price = ?, discount_price = ?, features = ?, session_count = ?, duration_months = ?, status = ? WHERE id = ?",
      [name, price, discount_price, JSON.stringify(features), session_count, duration_months, status, id]
    )

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error updating package:", error)
    return NextResponse.json({ error: "Failed to update package" }, { status: 500 })
  }
}

export async function DELETE(request: Request) {
  try {
    const { id } = await request.json()

    await query("DELETE FROM packages WHERE id = ?", [id])

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error deleting package:", error)
    return NextResponse.json({ error: "Failed to delete package" }, { status: 500 })
  }
}
