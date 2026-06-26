import prisma from "@/lib/prisma";
import { verifyJWT } from "@/lib/verifyJWT";
import { NextResponse } from "next/server";

export const GET = async (req: Request) =>{
  const cookie = req.headers.get("cookie") || "";
  const token = cookie
    .split("; ")
    .find((c) => c.startsWith("token="))
    ?.split("=")[1];

  if (!token) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const decoded = await verifyJWT(token, process.env.JWT_SECRET!);
  const userId = decoded.id;

  const total = await prisma.task.count({where:{userId:userId}})

  const pending = await prisma.task.count({where:{userId: userId, completed:false}})

  const completed = await prisma.task.count({where: {userId: userId, completed: true}})

  return NextResponse.json({total, pending, completed})



}