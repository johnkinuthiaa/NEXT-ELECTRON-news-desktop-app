import {Sidebar} from "@/components/layout/side-bar";
import Search from "@/components/layout/search";
import Link from "next/link";

const Header =()=>{
    return(
        <div className={"w-full  justify-between items-center flex py-4"}>
            <Link href={"/"} className={"flex items-center gap-1 font-bold"}>
                <div className={"bg-black text-white rounded py-1 px-1"}>Yagami</div>
                <div className={"py-2 px-1"}>Portal</div>
            </Link>
            <div className={"flex gap-3"}>
                <Search/>
                <Sidebar/>
            </div>
        </div>
    )
}
export default Header