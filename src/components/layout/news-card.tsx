import {Card, CardFooter, CardHeader, CardTitle} from "@/components/ui/card";
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime'

import {Article} from "@/lib/types/types";
import { useRouter } from "next/navigation";
import useNewsStore from "@/lib/store/newsStore";
type NewsCardProps ={
    article:Article,
    type:"headlines"|"search"
}
const NewsCard =({article,type}:NewsCardProps)=>{
    const {urlToImage,title,source,publishedAt} =article
    dayjs.extend(relativeTime)
    const router =useRouter()
    const{setCurrentArticle,articles,searchResults} =useNewsStore()
    return(
        <Card className={"flex justify-between cursor-pointer"} onClick={()=>{
            if(type==="headlines") {
                setCurrentArticle(articles.filter((article)=>article?.title===title)[0])
            }else{
                setCurrentArticle(searchResults.filter((article)=>article?.title===title)[0])
            }

            router.push(`/news/${encodeURIComponent(title)}`)
        }}>
            <CardHeader>
                <picture>
                    <img
                        className={"rounded w-full h-70 object-cover object-center"}
                        src={urlToImage??"https://placehold.co/400"}
                        alt={title}/>
                </picture>
                <CardTitle>{title}</CardTitle>
            </CardHeader>
            <CardFooter className={"flex flex-wrap justify-between items-center"}>
                <div className={"flex items-center gap-1"}>
                    <span className={"text-sm text-muted-foreground"}>
                        Posted
                    </span>
                    {dayjs(new Date(publishedAt??"")).fromNow()}
                </div>
                <div className={"flex items-center gap-1"}>
                    <span className={"text-sm text-muted-foreground"}>
                        Source:
                    </span>
                    {source?.name}
                </div>
            </CardFooter>
        </Card>
    )
}
export default NewsCard