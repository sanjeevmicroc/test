import { NextRequest, NextResponse } from "next/server";
import { db } from "mysqlconnet";

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const date =
      searchParams.get("date") || new Date().toISOString().split("T")[0];
    const status = searchParams.get("status") || "N";

    const [results]: any = await db.execute("CALL sp_get_request_list(?, ?)", [
      date,
      status,
    ]);

    // MySQL stored procedure returns array of result sets
    // Format: [{ resultSetIndex: 0, rowCount: n, rows: [...] }]
    const resultSet = Array.isArray(results) ? results : [results];

    return NextResponse.json({
      success: true,
      result: resultSet,
    });
  } catch (error: any) {
    console.error("Database error:", error);
    return NextResponse.json(
      { success: false, error: error.message || String(error) },
      { status: 500 },
    );
  }
}
