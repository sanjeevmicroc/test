import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function GET() {
  // Check for session cookie
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get("session");
  console.log("Session cookie:", sessionCookie);
  if (!sessionCookie?.value) {
    return NextResponse.json({ authenticated: false });
  }

  try {
    const session = JSON.parse(sessionCookie.value);
    return NextResponse.json({ authenticated: true, user: session });
  } catch {
    return NextResponse.json({ authenticated: false });
  }
}
