import axios from "axios";
import { ProductResponse } from "./types";


export async function getProducts ():Promise<ProductResponse[]>{

    const {data} = await axios.get("https://node5.onrender.com/user/user/")
    return data.data;
}
export async function delteProduct (id:string){

    const {data} = await axios.delete(`https://node5.onrender.com/user/user/${id}`,)
    return data.data;
}
export async function getRandomQuote() {
  const res = await fetch("https://dummyjson.com/quotes/random");
  return res.json() as Promise<{ quote: string; author: string }>;
}
