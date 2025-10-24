import { NextRequest, NextResponse } from "next/server";
import path from "path";
import { writeFile, mkdir } from "fs/promises";
import prisma from "@/lib/prisma";

export const POST = async (req: NextRequest) => {
  const { filename, content, treeId } = await req.json();

  if (!content) {
    return NextResponse.json({ error: "No content received." }, { status: 400 });
  }

  const buffer = Buffer.from(content);

  // Basic filename handling: avoid empty names and double .txt
  const rawName = (filename || "untitled").toString().trim();
  const name = rawName.toLowerCase().endsWith(".txt") ? rawName : `${rawName}.txt`;

  // Ensure upload directory exists
  const uploadsDir = path.join(process.cwd(), "public", "uploads", String(treeId || "0"));
  try {
    await mkdir(uploadsDir, { recursive: true });
    const fullPath = path.join(uploadsDir, name);
    await writeFile(fullPath, buffer);

    // Save file metadata to the database
    await prisma.note.create({
      data: {
        filepath: `/uploads/${treeId}/${encodeURIComponent(name)}`,
        createdAt: new Date(),
        updatedAt: new Date(),
        treeId: treeId || 0,
      },
    });

    return NextResponse.json({ Message: "Success" }, { status: 201 });
  } catch (error) {
    console.log("Error occured ", error);
    return NextResponse.json({ Message: "Failed", error: String(error) }, { status: 500 });
  }
};