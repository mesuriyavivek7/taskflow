import { NextResponse } from "next/server";
import { verifyJWT } from "@/lib/verifyJWT";

export async function middleware(req: any) {
  const token = req.cookies.get("token")?.value;

  if (!token) return NextResponse.redirect(new URL("/login", req.url));

  try {
    await verifyJWT(token, process.env.JWT_SECRET!);
    return NextResponse.next();
  } catch (err) {
    console.log(err)
    return NextResponse.redirect(new URL("/login", req.url));
  }
}

export const config = {
  matcher: ["/dashboard/:path*", "/tasks/:path*"],
};
