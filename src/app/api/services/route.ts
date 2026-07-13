import { NextResponse } from "next/server";
import { getServices, saveServices } from "@/lib/content";
import { verifyAdminToken } from "@/lib/auth";
import type { Service } from "@/lib/types";

export async function GET() {
  const services = await getServices();
  return NextResponse.json(services);
}

export async function PUT(request: Request) {
  if (!verifyAdminToken(request)) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }

  const services: Service[] = await request.json();
  await saveServices(services);
  return NextResponse.json({ success: true });
}
