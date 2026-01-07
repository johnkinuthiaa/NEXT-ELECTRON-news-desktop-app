"use client"
import NewsCard from "@/components/layout/news-card";

import {Fragment} from "react";
import useNewsStore from "@/lib/store/newsStore";

const LatestNews =()=>{
    const{articles} =useNewsStore()
    return(
        <div className={"flex flex-col w-full"}>
            <div className={"font-bold text-lg mb-6"}>Latest News</div>
            <div className={"grid grid-cols-2 gap-3 md:grid-cols-4"}>
                {articles.map((content,index)=>(
                    <Fragment key={index}>
                        <NewsCard article={content} type={"headlines"} />
                    </Fragment>
                ))}
                </div>
        </div>
    )
}
export default LatestNews