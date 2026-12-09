import { NextRequest, NextResponse } from "next/server";

export async function GET(req:NextRequest){

    console.log("product get api called..")
    return NextResponse.json({
        message:"get API CALLED.."
    })
}

export async function POST(req:NextRequest){

    console.log("product get api called..")
    const body = await req.json()
    console.log(body.name)
    return NextResponse.json({
        message:"get API CALLED.."
    })
}