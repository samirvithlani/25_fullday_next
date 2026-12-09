import mongoose from "mongoose";

const MONGODB_URI = "mongodb://127.0.0.1:27017/25fulldaynext"

type Cache={
    conn:typeof mongoose | null
    promise:Promise<typeof mongoose> | null
}

//gloabalThis:
const g = globalThis as unknown as {_mongoose?:Cache}
const cache : Cache =(g._mongoose??={conn:null,promise:null})

export async function connectDB(){
    if(cache.conn) return cache.conn
    if(!cache.promise){
        cache.promise = mongoose.connect(MONGODB_URI)
    }
    try{
        cache.conn = await cache.promise

    }catch(err){
        cache.promise = null
        throw err
    }

    return cache.conn
}
