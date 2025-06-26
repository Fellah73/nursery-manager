import { NextResponse } from "next/server";
import { verifyToken } from "./app/utils/jwt";

export async function middleware(req) {
    console.log("middlware entered");

    const token = req.cookies.get("authToken");

    if (!token) {
        console.log("token inexistant");
    }

    let payload = null;

    try {
        payload = await verifyToken(token);
    } catch (error) {
        console.log("erreur ", error);
    }

    if (!payload || !token) {
        const response = NextResponse.redirect(
            new URL(`/auth`, req.url)
        );

        response.cookies.set("authToken", "", { maxAge: 0, path: "/" });
        return response;
    }

    console.log("request can pass");
    return NextResponse.next();
}

export const config = {
    matcher: "/dashboard/:path*",
};
