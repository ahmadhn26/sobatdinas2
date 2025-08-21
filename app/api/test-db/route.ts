export async function GET() {
  try {
    const { query } = await import("@/lib/mysql")

    // Test koneksi dengan query sederhana
    const result = await query("SELECT 1 as test")

    // Test apakah tabel users ada
    const tableCheck = await query(
      `
      SELECT COUNT(*) as count 
      FROM information_schema.tables 
      WHERE table_schema = ? AND table_name = 'users'
    `,
      [process.env.DB_NAME || "sobat_dinas"], // Added fallback for DB_NAME
    )

    return Response.json({
      success: true,
      message: "Database connected successfully!",
      connection: "OK",
      database: process.env.DB_NAME || "sobat_dinas",
      tablesExist: tableCheck[0].count > 0,
      testQuery: result[0],
    })
  } catch (error: any) {
    // Added type annotation for error
    return Response.json(
      {
        success: false,
        message: "Database connection failed",
        error: error.message,
        details: {
          host: process.env.DB_HOST || "localhost",
          port: process.env.DB_PORT || "3306",
          user: process.env.DB_USER || "root",
          database: process.env.DB_NAME || "sobat_dinas",
        },
      },
      { status: 500 },
    )
  }
}
