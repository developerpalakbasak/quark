import { NextResponse, type NextRequest } from "next/server";
import axiosInstance from "./components/utils/axiosInstance";

export async function proxy(req: NextRequest) {
  const url = req.nextUrl.clone();

  try {
    // Forward cookies from the request
    const cookie = req.headers.get("cookie") || "";

    const { data } = await axiosInstance.get("/profile", {
      headers: { cookie },
      withCredentials: true,
    });

    if (data?.loggedIn && data?.username) {
      url.pathname = `/${data.username}`;
      return NextResponse.redirect(url);
    }
  } catch (err) {
    console.error("Proxy profile check error:", err);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/login"],
};