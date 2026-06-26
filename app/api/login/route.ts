import bcrypt from "bcryptjs";
import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import jwt from 'jsonwebtoken'

export const POST = async (req:Request) =>{
    try{
      const {email, password} = await req.json()

      const user = await prisma.user.findUnique({where:{email}})

      if(!user) return NextResponse.json({message: "User not found."})

      const isPasswordCorrect = await bcrypt.compare(password, user.password)

      if(!isPasswordCorrect) return NextResponse.json({message:'Password is incorrect'})

      const token = jwt.sign({id: user.id}, process.env.JWT_SECRET as string)

      const cookie = await cookies()

      cookie.set("token",token,{
        httpOnly:true,
        maxAge: 60 * 60 * 24
      })

      return NextResponse.json({message:"Login Successfully"})

    }catch(err){
      return NextResponse.json({message:"Login Succefully."})
    }
}