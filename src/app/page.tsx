"use client"
import HotTopics from "@/components/layout/hot-topics";
import LatestNews from "@/components/layout/latest-news";
import fetchNews from "../../actions/fetchNews";
import { useEffect} from "react";
import useNewsStore from "@/lib/store/newsStore";
import {toast} from "sonner";


export default function Page() {
    const {setArticles,setTopArticle} =useNewsStore()
    useEffect(()=>{
        fetchNews({type:"headlines"}).then((response)=>{
            if(typeof response ==="string"){
                toast("Error fetching data", {
                    description: "Could not fetch data from our servers. please check your internet and try again",
                })
                return
            }
            setTopArticle(response[0])
            response.shift()
            setArticles(response)

        })
    },[setArticles, setTopArticle])
return (
    <div className={"flex flex-col gap-6 mb-4"}>
        <HotTopics/>
        <LatestNews/>
    </div>
)
}