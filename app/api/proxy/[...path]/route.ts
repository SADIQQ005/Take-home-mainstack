import { NextRequest, NextResponse } from "next/server"

const API_BASE_URL = "https://fe-task-api.mainstack.io"

export async function GET(req: NextRequest, context: { params: Promise<{ path: string[] }> }) {
  const { path } = await context.params;
  const endpoint = path.join("/");
  const url = `${API_BASE_URL}/${endpoint}${req.nextUrl.search}`

  try {
    const res = await fetch(url, {
      headers: { "Content-Type": "application/json" },
      cache: "no-store",
    })

    const data = await res.json()
    return NextResponse.json(data, { status: res.status })
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch API" }, { status: 500 })
  }
}
