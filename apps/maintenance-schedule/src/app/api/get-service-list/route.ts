import { NextRequest, NextResponse } from "next/server";
import { db } from "mysqlconnet";

export async function GET(request: NextRequest) {
  console.log("Fetching services for date:", request);
  try {
    const searchParams = request.nextUrl.searchParams;
    const date =
      searchParams.get("date") || new Date().toISOString().split("T")[0];

    const [rows] = await db.execute("CALL sp_get_service_list(?, ?)", [
      date,
      "N",
    ]);

    return NextResponse.json({ success: true, services: rows });
  } catch (error: any) {
    console.error("Database error:", error);
    return NextResponse.json(
      { success: false, error: error.message || String(error) },
      { status: 500 },
    );
  }
}
