import prisma from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';
import { generateToken, hashPassword } from '@/lib/auth';

export async function POST(req: NextRequest) {
  try {
    console.log('SIGNUP ROUTE - DATABASE_URL:', process.env.DATABASE_URL);
    const { email, password } = await req.json();
    const hashedPassword = await hashPassword(password);
    const user = await prisma.user.create({
      data: { email, password: hashedPassword },
    });

    if (!user) {
      return NextResponse.json(
        { success: false, message: 'User creation failed' },
        { status: 500 }
      );
    }

    const tree = await prisma.tree.create({
      data: { userId: user.id },
    });

    if (!tree) {
      return NextResponse.json(
        { success: false, message: "Tree creation failed" },
        { status: 500 }
      );
    }
    const token = generateToken({ id: user.id, email: user.email });

    return NextResponse.json({ success: true, token, treeId: tree.id });
  } catch (error) {
    console.error("❌ Signup error:", error);
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 }
    );
  }
}
