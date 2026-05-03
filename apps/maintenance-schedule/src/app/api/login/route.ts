import { NextResponse } from "next/server";
import { db } from "mysqlconnet";
import { cookies } from "next/headers";

export async function POST(request: Request) {
  try {
    const { userId, password } = await request.json();

    if (!userId || !password) {
      return NextResponse.json(
        { success: false, error: "User ID and password are required" },
        { status: 400 }
      );
    }

    const [rows]: any = await db.execute(
      `SELECT user_id, name, access_maint, access_schedule,
        access_verify, access_approve, user_level
        FROM users
        WHERE user_id = ? AND password = ? AND active = 'Y'`,
      [userId, password]
    );

    if (rows.length === 0) {
      return NextResponse.json(
        { success: false, error: "Invalid credentials" },
        { status: 401 }
      );
    }

    const user = rows[0];
    const cookiesObj = await cookies();
    cookiesObj.set("session", JSON.stringify(user), {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 60 * 60 * 24 // 24 hours
    });

    return NextResponse.json({ success: true, user });
  } catch (error: any) {
    console.error("Login error:", error);
    return NextResponse.json(
      { success: false, error: error.message || String(error) },
      { status: 500 }
    );
  }
}