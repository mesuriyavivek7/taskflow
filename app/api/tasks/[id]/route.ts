import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

export const PUT = async (req: Request, {params}: {params: {id:string}}) =>{
    const {id} = await params
    
    const body = await req.json() 

    await prisma.task.update(
    {
        where:{id: Number(id)},
        data:body
    })

    return NextResponse.json({message:"Task updated successfully."})
}

export const DELETE = async (req: Request, {params}: {params: {id: string}}) =>{
    const {id} = await params

    await prisma.task.delete({
       where: {
        id: Number(id)
       }
    })

    return NextResponse.json({message:"Task deleted successfully."})
}