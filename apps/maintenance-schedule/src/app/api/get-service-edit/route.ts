import { NextRequest, NextResponse } from "next/server";
import { db } from "mysqlconnet";

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const device_id = searchParams.get("device_id") || "1";
    const user_id = searchParams.get("user_id") || "";
    const schedule_type = searchParams.get("schedule_type") || "H";
    const id = searchParams.get("id") || "0";
    const status_type = searchParams.get("status_type") || "0";

    const [results]: any = await db.execute(
      "CALL sp_get_service_edit(?, ?, ?, ?, ?)",
      [device_id, user_id, schedule_type, id, status_type]
    );

    // MySQL stored procedure returns array of result sets
    // results[0] = master data (inspection_master)
    // results[1] = child rows (inspection_tran_temp)
    const masterData = results[0] || [];
    const childData = results[1] || [];

    return NextResponse.json({
      success: true,
      master: masterData,
      children: childData
    });
  } catch (error: any) {
    console.error("Database error:", error);
    return NextResponse.json(
      { success: false, error: error.message || String(error) },
      { status: 500 }
    );
  }
}