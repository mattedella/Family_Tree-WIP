import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

interface Params {
  treeId: string;
}

export async function GET(req: NextRequest, context: { params: Promise<Params> }) {
  try {
    const { treeId } = await context.params;
    const id = parseInt(treeId);
		console.log("Fetching notes for treeId:", treeId);
    if (isNaN(id)) {
      return NextResponse.json({ success: false, message: "ID not valid" }, { status: 400 });
    }
		const note = await prisma.note.findMany({
			where: {
				treeId: id,
			},
		});
		console.log("Fetched notes:", note);
		if (!note) {
			return NextResponse.json({ success: false, message: "No notes found" }, { status: 404 });
		}

    return NextResponse.json({ success: true, note });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ success: false, message: "Server error" }, { status: 500 });
  }
}