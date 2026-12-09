import mongoose, { InferSchemaType, Model, Schema } from "mongoose";

const productSchema = new Schema({
    title:{
        type:String
    },
    price:{
        type:Number
    },
    stock:{
        type:Number
    }
})

export type ProductDoc = InferSchemaType<typeof productSchema>
export const Product:Model<ProductDoc> = (mongoose.models.Product as Model<ProductDoc>) 
|| mongoose.model<ProductDoc>("products",productSchema)