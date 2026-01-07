"use client"
import { useParams } from "next/navigation"
import useNewsStore from "@/lib/store/newsStore";
import BackButton from "@/components/layout/back-button";
import {Fragment} from "react";
import NewsCard from "@/components/layout/news-card";

const Page =()=>{
    const {searchTerm} =useParams()
    const {searchResults} =useNewsStore()
    return(
        <div className={"flex flex-col gap-5 w-[90%] mx-auto"}>
            <BackButton/>
            <div className={"flex flex-col items-center gap-4"}>
                <div className={"flex items-center gap-1"}>
                    Search results for <span className={"font-bold text-lg"}>{ searchTerm }</span>
                </div>
                {searchResults.length>1?(
                    <div className={"grid grid-cols-2 gap-3 md:grid-cols-4"}>
                        {searchResults?.map((results,index)=>(
                            <Fragment key={index}>
                                <NewsCard article={results} type={"search"} />
                            </Fragment>
                        ))}
                    </div>
                ):(
                    <div>Results not found</div>
                )}

            </div>
        </div>
    )
}
export default Page