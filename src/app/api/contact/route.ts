import { NextResponse } from "next/server";

type ContactPayload = {
  name?: string;
  email?: string;
  phone?: string;
  company?: string;
  message?: string;
  language?: string;
};

export async function POST(request: Request) {
  try {
    const payload = (await request.json()) as ContactPayload;
    if (!payload.name || !payload.email || !payload.message) {
      return NextResponse.json(
        { success: false, error: "missing_fields" },
        { status: 400 },
      );
    }

    const submittedAt = new Date().toISOString();

    console.log("Contact request received", {
      ...payload,
      submittedAt,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Failed to handle contact request", error);
    return NextResponse.json(
      { success: false, error: "server_error" },
      { status: 500 },
    );
  }
}
