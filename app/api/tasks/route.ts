import prisma from "@/lib/prisma";
import { verifyJWT } from "@/lib/verifyJWT";
import { NextResponse } from "next/server";


export const GET = async (req: Request) => {
    const cookieHeader = req.headers.get("cookie") || "";
  
    // Extract JWT only (no extra characters)
    const token = cookieHeader
      .split("; ")
      .find((c) => c.startsWith("token="))
      ?.split("=")[1];
  
    if (!token) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
  
    // Decode token from Edge-safe verify function
    const decoded = await verifyJWT(token, process.env.JWT_SECRET as string);
  
    const userId = decoded.id; // because sign({ id: user.id })
  
    const tasks = await prisma.task.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" }
    });
  
    return NextResponse.json(tasks);
};

export const POST = async (req: Response) => {

    const cookieHeader = req.headers.get("cookie") || "";
  
    // Extract JWT only (no extra characters)
    const token = cookieHeader
      .split("; ")
      .find((c) => c.startsWith("token="))
      ?.split("=")[1];
  
    if (!token) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
  
    // Decode token from Edge-safe verify function
    const decoded = await verifyJWT(token, process.env.JWT_SECRET as string);
  
    const userId = decoded.id; // because sign({ id: user.id })
  
    const {title, description} = await req.json() 

    await prisma.task.create({
        data:{
            title,
            description,
            userId
        }
    })

    return NextResponse.json({message:"New Task created."})
} 

