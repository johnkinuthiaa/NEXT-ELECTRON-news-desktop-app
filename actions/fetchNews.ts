"use server"
import {NewsResponse} from "@/lib/types/types";
type params ={
    type:"headlines"|"search",
    query?:string
}
const fetchNews =async({type,query}:params)=>{
    try{
        const API_KEY=process.env.NEXT_PRIVATE_NEWS_API_KEY!
        const API_URL=type=="search"?
            process.env.NEXT_PRIVATE_NEWS_EVERYTHING_API_URL+`${query}&apiKey=`!:
            process.env.NEXT_PRIVATE_NEWS_HEADLINES_API_URL!

        const response =await fetch(API_URL+API_KEY,{
            method:"GET",
        })
        const data:NewsResponse =await response.json()
        return data.articles
    }catch(e){
        return(`${e}`)
    }
}
export default fetchNews