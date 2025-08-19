import db from '@/services/prisma';
import { NextResponse } from 'next/server';
import bcrypt from 'bcrypt';


export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { userName, email, password } = body;

    // Check if user already exists
    const existingUser = await db.user.findUnique({ where: { email } });
    if (existingUser) {
      return NextResponse.json({ error: 'User already exists' }, { status: 400 });
    }

    // Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create the user
    const user = await db.user.create({
        //@ts-ignore
      data: {
        userName,
        email,
        password: hashedPassword,
      },
    });

    return NextResponse.json({ user, message: `Welcome ${user.userName}` }, { status: 201 });

  } catch (error) {
    console.error("Signup error:", error);
    return NextResponse.json({ error: 'Signup failed. Internal server error.' }, { status: 500 });
  }
}
