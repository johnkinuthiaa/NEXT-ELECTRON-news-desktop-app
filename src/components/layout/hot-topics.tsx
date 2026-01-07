"use client"

import { Button } from "../ui/button";
import useNewsStore from "@/lib/store/newsStore";

const HotTopics =()=>{
    const{topArticle} =useNewsStore()
    return(
        <div className={"flex flex-col w-full my-10 "}>
            <div className={"font-bold text-lg leading-relaxed"}>Hot Topics</div>
            <div className={"flex w-full flex-wrap gap-3 items-start h-full mt-5"}>
                <picture className={"flex flex-col relative flex-1/3"}>
                    <img
                        className={"rounded"}
                        src={topArticle?.urlToImage??"https://placehold.co/600x400"}
                        alt={topArticle.title}/>
                    <div className={"font-bold absolute bottom-10 opacity-80  text-3xl leading-relaxed isolate rounded-xl bg-black/30 shadow-lg ring-1 ring-black/5"}>
                        <div className={"text-white opacity-100"}>{topArticle.title}</div>
                    </div>
                </picture>
                <div className={"flex flex-1 leading-[1.9] h-full"}>
                    <span>{topArticle?.description} <span><Button className={"cursor-pointer"} variant={"link"}>Read more...</Button></span> </span>
                </div>
            </div>
        </div>
    )
}
export default HotTopics