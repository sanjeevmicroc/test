import { NextResponse } from "next/server";
import { db } from "mysqlconnet";

export async function GET() {
  try {
    const [rows] = await db.execute("SELECT user_id, name FROM users");
    return NextResponse.json({ success: true, users: rows });
  } catch (error: any) {
    console.error("Database error:", error);
    return NextResponse.json(
      { success: false, error: error.message || String(error) },
      { status: 500 },
    );
  }
}
