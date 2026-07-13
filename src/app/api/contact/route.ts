import { NextRequest, NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";
import { sendContactEmail } from "@/lib/email";
import type { ContactFormData } from "@/lib/types";

async function saveContactBackup(data: ContactFormData) {
  const contactsDir = path.join(process.cwd(), "content", "contacts");
  await fs.mkdir(contactsDir, { recursive: true });
  const filename = `${Date.now()}-${data.email.replace(/[^a-z0-9]/gi, "_")}.json`;
  await fs.writeFile(
    path.join(contactsDir, filename),
    JSON.stringify({ ...data, receivedAt: new Date().toISOString() }, null, 2)
  );
}

export async function POST(request: NextRequest) {
  try {
    const data: ContactFormData = await request.json();

    if (!data.name || !data.email || !data.subject || !data.message) {
      return NextResponse.json(
        { error: "Campos requeridos faltantes" },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
      return NextResponse.json({ error: "Email inválido" }, { status: 400 });
    }

    await saveContactBackup(data);

    const { sent, error } = await sendContactEmail(data);

    if (!sent && process.env.CONTACT_EMAIL) {
      console.error("Error enviando email:", error);
      return NextResponse.json(
        { error: "No se pudo enviar el mensaje. Intenta más tarde." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      emailSent: sent,
    });
  } catch {
    return NextResponse.json(
      { error: "Error al procesar el formulario" },
      { status: 500 }
    );
  }
}
