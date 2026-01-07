"use client"
import { Button } from "@/components/ui/button"

import {
    Sheet,
    SheetClose,
    SheetContent,
    SheetDescription,
    SheetFooter,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet"
import {Menu} from "lucide-react";
import {NEWS_CATEGORIES} from "@/lib/constants/sidebar-items";
import fetchNews from "../../../actions/fetchNews";
import {toast} from "sonner";
import {useRouter} from "next/navigation";
import useNewsStore from "@/lib/store/newsStore";

export function Sidebar() {
    const router =useRouter()
    const{setSearchResults} =useNewsStore()

    const performSearch =(searchItem:string)=>{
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
    return (
        <Sheet>
            <SheetTrigger asChild>
                <Button variant={"outline"} size={"icon"}>
                    <Menu/>
                </Button>
            </SheetTrigger>
            <SheetContent>
                <SheetHeader>
                    <SheetTitle>Menu</SheetTitle>
                    <SheetDescription>
                        Browse the different available news categories and read
                    </SheetDescription>
                </SheetHeader>
                <div className="grid grid-cols-2 flex-1 auto-rows-min gap-4 px-4">
                    {NEWS_CATEGORIES.map((category,index)=>(
                        <div
                            onClick={()=>{
                                performSearch(category)
                            }}
                            className={"hover:bg-gray-200 py-1 px-1 cursor-pointer"}
                            key={index}
                        >
                            {category}
                        </div>
                    ))}
                </div>
                <SheetFooter>
                    <SheetClose asChild>
                        <Button variant="outline">Close</Button>
                    </SheetClose>
                </SheetFooter>
            </SheetContent>
        </Sheet>
    )
}
