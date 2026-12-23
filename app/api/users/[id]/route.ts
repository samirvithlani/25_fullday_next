import { connectDB } from "@/lib/db";
import { User } from "@/models/User";
import { NextRequest, NextResponse } from "next/server";

type Ctx = {
    params:Promise<{id:string}>
}
export async function GET(req:NextRequest,{params}:Ctx) {
    
    const {id} = await params;
    await connectDB()

    try{
    const foundUsers = await User.findById(id)
    return NextResponse.json({
        message:"user found",
        data:foundUsers
    })
    }catch(err){
        return NextResponse.json({message:"error while ferch user",err:err})
    }

}