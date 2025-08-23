import { NextRequest, NextResponse } from "next/server"
import { query } from "@/lib/mysql"

export async function GET() {
  try {
    const packages = await query(`
      SELECT 
        p.*,
        COUNT(ps.session_id) as sessions_count
      FROM packages p
      LEFT JOIN package_sessions ps ON p.id = ps.package_id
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

export async function POST(request: NextRequest) {
  try {
    const { name, price, discount_price, features, session_count, duration_months, status, selected_sessions } = await request.json()

    // Insert package
    const result = await query(
      "INSERT INTO packages (name, price, discount_price, features, session_count, duration_months, status) VALUES (?, ?, ?, ?, ?, ?, ?)",
      [name, price, discount_price, JSON.stringify(features), session_count, duration_months, status || "active"]
    )

    const packageId = result.insertId

    // Insert package sessions
    if (selected_sessions && selected_sessions.length > 0) {
      for (let i = 0; i < selected_sessions.length; i++) {
        await query(
          "INSERT INTO package_sessions (package_id, session_id, order_number) VALUES (?, ?, ?)",
          [packageId, selected_sessions[i], i + 1]
        )
      }
    }

    return NextResponse.json({ success: true, id: packageId })
  } catch (error) {
    console.error("Error creating package:", error)
    return NextResponse.json({ error: "Failed to create package" }, { status: 500 })
  }
}

export async function PUT(request: NextRequest) {
  try {
    const { id, name, price, discount_price, features, session_count, duration_months, status, selected_sessions } = await request.json()

    // Update package
    await query(
      "UPDATE packages SET name = ?, price = ?, discount_price = ?, features = ?, session_count = ?, duration_months = ?, status = ? WHERE id = ?",
      [name, price, discount_price, JSON.stringify(features), session_count, duration_months, status, id]
    )

    // Delete existing package sessions
    await query("DELETE FROM package_sessions WHERE package_id = ?", [id])

    // Insert new package sessions
    if (selected_sessions && selected_sessions.length > 0) {
      for (let i = 0; i < selected_sessions.length; i++) {
        await query(
          "INSERT INTO package_sessions (package_id, session_id, order_number) VALUES (?, ?, ?)",
          [id, selected_sessions[i], i + 1]
        )
      }
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error updating package:", error)
    return NextResponse.json({ error: "Failed to update package" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { id } = await request.json()

    // Delete package sessions first (due to foreign key constraint)
    await query("DELETE FROM package_sessions WHERE package_id = ?", [id])
    
    // Delete package
    await query("DELETE FROM packages WHERE id = ?", [id])

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error deleting package:", error)
    return NextResponse.json({ error: "Failed to delete package" }, { status: 500 })
  }
}
