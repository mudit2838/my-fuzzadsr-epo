// import { NextResponse } from "next/server";

// export async function POST(request: Request) {
//   const data = await request.json();
//   console.log("Contact Form:", data);

//   return NextResponse.json({ message: "Success" });
// }

import { NextResponse } from "next/server";
import clientPromise from "../../lib/mongodb";

export async function POST(req: Request) {

  try {
    const body = await req.json();

    const client = await clientPromise;
    const db = client.db("fuzzads");

    await db.collection("contacts").insertOne({
      ...body,
      createdAt: new Date().toLocaleString(),
    });

    return NextResponse.json({ success: true, message: "Data saved" }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ success: false, error: "Database error" }, { status: 500 });
  }
}
