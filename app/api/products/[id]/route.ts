import { NextRequest, NextResponse } from "next/server";



export async function GET(req:NextRequest){

    console.log("GTE BY ID")
    return NextResponse.json({
        message:"GET BY ID API CALLED."
    })
}
export async function DELETE(req:NextRequest){

    console.log("GTE BY ID")
    return NextResponse.json({
        message:"GET BY ID API CALLED."
    })
}

export async function PUT(req:NextRequest){

    console.log("GTE BY ID")
    return NextResponse.json({
        message:"GET BY ID API CALLED."
    })
}
