"use client"
import useNewsStore from "@/lib/store/newsStore";
import BackButton from "@/components/layout/back-button";
import {Button} from "@/components/ui/button";
import Link from "next/link";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";

const Page =()=>{
    const {currentArticle} =useNewsStore()
    dayjs.extend(relativeTime)

    return(
        <div className={"flex flex-col gap-5 w-[80%] mx-auto"}>
            <BackButton/>
            <div className={"flex items-center gap-4"}>
                <div className={"flex items-center gap-1"}>
                    <span className={"text-sm text-muted-foreground"}>
                        Posted
                    </span>
                    {dayjs(new Date(currentArticle?.publishedAt))?.fromNow()}
                </div>
                <div className={"flex items-center gap-1"}>
                    <span className={"text-sm text-muted-foreground"}>
                        Source:
                    </span>
                    {currentArticle.source?.name}
                </div>
            </div>
            <div className={"flex w-full flex-col gap-3 items-start h-full mt-5"}>
                <picture className={"flex flex-col relative flex-1/3"}>
                    <img
                        className={"rounded"}
                        src={currentArticle?.urlToImage??"https://placehold.co/600x400"}
                        alt={currentArticle.title}/>
                    <div className={"font-bold absolute bottom-10 opacity-80  text-3xl leading-relaxed isolate rounded-xl bg-black/30 shadow-lg ring-1 ring-black/5"}>
                        <div className={"text-white opacity-100"}>{currentArticle.title}</div>
                    </div>
                </picture>
                <div className={"flex flex-1 leading-[1.9] h-full"}>
                    <span>{currentArticle?.description}
                        <Link target={"_blank"} href={currentArticle?.url??""}>
                            <span><Button className={"cursor-pointer"} variant={"link"}>Read Full article...</Button></span>
                        </Link>
                    </span>
                </div>
            </div>

        </div>
    )
}
export default Page