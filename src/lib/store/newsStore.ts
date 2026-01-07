import {create} from "zustand/react";
import {Article} from "@/lib/types/types";
import {persist} from "zustand/middleware";

type newsStoreState ={
    articles:Article[],
    currentArticle:Article,
    topArticle:Article,
    searchResults:Article[],
    setSearchResults:(articles:Article[])=>void,
    setArticles:(articles:Article[])=>void,
    setCurrentArticle:(article:Article)=>void,
    setTopArticle:(article:Article)=>void
}
const useNewsStore =create<newsStoreState>()(persist((set)=>({
    articles:[],
    currentArticle: {
        source: {
            id: "",
            name: ""
        },
        author: "",
        title: "",
        description: null,
        url: null,
        urlToImage: null,
        publishedAt: "",
        content: null
    },
    topArticle: {
        source: {
            id: "",
            name: ""
        },
        author: "",
        title: "",
        description: null,
        url: null,
        urlToImage: null,
        publishedAt: "",
        content: null
    },
    searchResults:[],
    setSearchResults:(articles:Article[])=>{
        set({
            searchResults:articles
        })
    },
    setTopArticle:(article)=>{
        set({topArticle:article})
    },
    setArticles:(articles:Article[])=>{
        set({articles:articles})
    },
    setCurrentArticle:(article:Article)=>{
        set({
            currentArticle:article
        })
    }
}),({
    name:"news-store",
    version:1.0
})))
export default useNewsStore