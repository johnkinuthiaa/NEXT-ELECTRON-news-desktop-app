"use client"
import { Button } from "../ui/button"
import {Rocket} from "lucide-react";

const BackToTop =()=>{
    return(
        <div className={"w-fit z-9999 rounded-full p-2 bg-primary right-10 fixed "}>
            <Button onClick={()=>{
                scrollTo({
                    left:0,
                    top:0,
                    behavior: "smooth",
                })
            }} className={"w-fit py-1 px-2"} size={"icon-lg"}>
                <Rocket size={18}/>
            </Button>
        </div>
    )
}
export default BackToTop