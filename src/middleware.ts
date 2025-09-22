import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { verifyJwt } from "@/lib/auth";

export function middleware(req: NextRequest) {
    const token = req.cookies.get("token")?.value;

    if (!token || !verifyJwt(token)) {
        // если нет токена или он битый → редирект на login
        return NextResponse.redirect(new URL("/login", req.url));
    }

    return NextResponse.next();
}

export const config = {
    matcher: ["/route.ts/:path*", "/profile/:path*"],
};
