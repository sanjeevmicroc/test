import { NextRequest, NextResponse } from "next/server";
import { db } from "mysqlconnet";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { device_id, user_id, schedule_id, approval } = body;

    const [rows]: any = await db.execute(
      "CALL sp_post_service_edit(?, ?, ?, ?)",
      [device_id, user_id, schedule_id, approval]
    );

    const result = rows[0]?.[0] || {};

    if (result.status?.includes('ERROR')) {
      return NextResponse.json(
        { success: false, error: result.status },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, data: result });
  } catch (error: any) {
    console.error("Database error:", error);
    return NextResponse.json(
      { success: false, error: error.message || String(error) },
      { status: 500 }
    );
  }
}