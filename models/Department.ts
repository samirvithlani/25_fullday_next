import mongoose, { InferSchemaType, Model, Schema } from "mongoose";


const departmentSchema = new Schema({
    name:{
        type:String
    },
   
    status:{
        type:Boolean,
        default:true
    }
})


export type DepartmentDoc = InferSchemaType<typeof departmentSchema>
export const Department:Model<DepartmentDoc> = (mongoose.models.departments as Model<DepartmentDoc>) 
|| mongoose.model<DepartmentDoc>("departments",departmentSchema)