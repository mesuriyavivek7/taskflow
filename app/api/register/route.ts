import prisma from "@/lib/prisma";
import bcrypt from "bcryptjs"
import { NextResponse } from "next/server";


export const POST = async (req:Request) =>{
    try{
        const {email, password} = await req.json() 
        
        if(!email || !password) return NextResponse.json({message:"Email and password is required."})

        const hashedpassword = await bcrypt.hash(password, 10)

        await prisma.user.create({
            data: {
                email,
                password:hashedpassword
            }
        })
   
        return NextResponse.json({message:"New User created successfully."})

    }catch(err){
        return NextResponse.json({error:"Something went wrong."})
    }
}