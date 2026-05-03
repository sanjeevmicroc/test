import { NextRequest, NextResponse } from "next/server";
import { db } from "mysqlconnet";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { parent_id, activity_id, serial_no, ser_no, result, action } = body;

    // Update inspection_tran
    await db.execute(
      "UPDATE inspection_tran SET action = ?, result = ? WHERE ParentId = ? AND activity_id = ?",
      [action, result, parent_id, activity_id]
    );

    // Update inspection_tran_temp
    await db.execute(
      "UPDATE inspection_tran_temp SET action = ?, result = ? WHERE serial_no = ? AND SerNo = ?",
      [action, result, serial_no, ser_no]
    );

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("Database error:", error);
    return NextResponse.json(
      { success: false, error: error.message || String(error) },
      { status: 500 }
    );
  }
}