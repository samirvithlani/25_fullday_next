import { NextRequest, NextResponse } from "next/server";


type ctx ={params:Promise<{id:string}>}

export async function GET(req:NextRequest,{params}:ctx){

    const {id} = await params
    console.log("GTE BY ID")
    return NextResponse.json({
        message:`GET BY ID API CALLED ${id}`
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
