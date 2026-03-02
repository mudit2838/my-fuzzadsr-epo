import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const data = await request.json();
  console.log("Contact Form:", data);

  return NextResponse.json({ message: "Success" });
}