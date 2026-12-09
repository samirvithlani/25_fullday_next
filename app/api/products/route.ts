import { connectDB } from "@/lib/db";
import { Product } from "@/models/Product";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req:NextRequest){

    await connectDB()
    const products = await Product.find({})
    console.log("product get api called..")
    return NextResponse.json({
        message:"get API CALLED..",
        data:products
    })
}

export async function POST(req:NextRequest){

    await connectDB()
    console.log("product get api called..")
    const body = await req.json()
    const savedProduct = await Product.create(body)
    return NextResponse.json({
        message:"get API CALLED..",
        data:savedProduct
    })
}