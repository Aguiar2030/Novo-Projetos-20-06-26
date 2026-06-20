import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const token = btoa(JSON.stringify({ timestamp: Date.now(), secure: true }));
  return NextResponse.json({ csrfToken: token });
}

export async function POST(request: NextRequest) {
  try {
    const origin = request.headers.get("origin");
    const appUrl = process.env.NEXT_PUBLIC_APP_URL;

    if (appUrl && origin && origin !== appUrl) {
      return new NextResponse("Forbidden: Invalid Origin", { status: 403 });
    }

    const csrfToken = request.headers.get("x-csrf-token");
    if (!csrfToken) {
      return new NextResponse("Forbidden: Missing CSRF Token", { status: 403 });
    }

    try {
      const decoded = JSON.parse(atob(csrfToken));
      if (!decoded.secure || Date.now() - decoded.timestamp > 3600000) {
        return new NextResponse("Forbidden: Expired or Invalid CSRF Token", { status: 403 });
      }
    } catch {
      return new NextResponse("Forbidden: Malformed CSRF Token", { status: 403 });
    }

    return new NextResponse("Streaming Validado com Sucesso", { status: 200 });
  } catch (error) {
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}