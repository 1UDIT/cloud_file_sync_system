import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";

import clientPromise from "@/lib/mongodb";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json();
    const normalizedEmail = typeof email === "string" ? email.trim().toLowerCase() : "";

    if (!/^\S+@\S+\.\S+$/.test(normalizedEmail) || typeof password !== "string" || password.length < 8) {
      return NextResponse.json(
        { error: "Enter a valid email and a password of at least 8 characters." },
        { status: 400 },
      );
    }

    const client = await clientPromise;
    const users = client.db().collection("users");

    if (await users.findOne({ email: normalizedEmail })) {
      return NextResponse.json({ error: "An account with this email already exists." }, { status: 409 });
    }

    const passwordHash = await bcrypt.hash(password, 12);
    const result = await users.insertOne({
      email: normalizedEmail,
      passwordHash,
      createdAt: new Date(),
    });

    return NextResponse.json({ user: { id: result.insertedId.toString(), email: normalizedEmail } }, { status: 201 });
  } catch (error) {
    console.error("Registration failed", error);
    return NextResponse.json({ error: "Unable to create the account. Check your database connection." }, { status: 500 });
  }
}
