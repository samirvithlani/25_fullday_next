import { connectDB } from "@/lib/db";
import { User } from "@/models/User";
import { NextRequest, NextResponse } from "next/server";

//localhost:3000/api/users
export async function GET(req:NextRequest) {
    
     await connectDB()
     const foundUsers = await User.find({})
     return NextResponse.json({message:"user fetced",data:foundUsers},{status:200})

}

export async function POST(req:NextRequest){

    const body = await req.json()
    await connectDB()
    const savedUser = await User.create(body)
    return NextResponse.json({
        message:"user saved",
        data:savedUser
    },{status:201})

}