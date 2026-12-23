import mongoose, { InferSchemaType, Model, Schema } from "mongoose";


const userSchema = new Schema({
    name:{
        type:String
    },
    email:{
        type:String,
        unique:true,
        trim:true
    },
    password:{
        type:String
    },
    age:{
        type:Number
    },
    status:{
        type:Boolean,
        default:true
    },
    departmentId:{
        type:mongoose.Schema.ObjectId,
        ref:"departments"
    }

})


export type UserDoc = InferSchemaType<typeof userSchema>
export const User:Model<UserDoc> = (mongoose.models.users as Model<UserDoc>) 
|| mongoose.model<UserDoc>("users",userSchema)