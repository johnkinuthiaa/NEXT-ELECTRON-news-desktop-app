"use client"
import {useState} from "react";
import { Button } from "../ui/button";
import {SearchIcon, Send} from "lucide-react";
import { Input } from "../ui/input";
import fetchNews from "../../../actions/fetchNews";
import {toast} from "sonner";
import useNewsStore from "@/lib/store/newsStore";
import {useRouter} from "next/navigation";



const Search =()=>{
    const [clicked,setClicked] =useState<boolean>(false)
    const[searchItem,setSearchItem] =useState<string>("")
    const router =useRouter()
    const{setSearchResults} =useNewsStore()
    const performSearch =()=>{
        if(!searchItem){
            return
        }
        fetchNews({type: "search", query:searchItem}).then((response)=>{
            if(typeof response ==="string"){
                toast("No results found", {
                    description: "Could not fetch data from our servers. please check your internet and try again",
                })
                return
            }
            setSearchResults(response)
            router.push(`/search/${encodeURIComponent(searchItem)}`)

        })
    }
    return(
        <div >
            {clicked?
                <form
                    onClick={(e)=>{
                        e.preventDefault()
                        performSearch()
                    }}
                    className={"flex gap-1 items-center"}>
                    <Input
                        required={true}
                        onChange={(e)=>{
                            setSearchItem(e.target.value)
                        }}
                        type={"text"}
                        placeholder={"search for a topic"}/>
                    <Button type={"submit"} size={"icon-sm"}><Send/></Button>
                </form>
                :
                <Button onClick={()=>{
                    setClicked(true)
                }} variant={"outline"}  size={"icon"}>
                    <SearchIcon/>
                </Button>

            }
        </div>
    )
}
export default Search