import { Button } from "../ui/button"
import {ChevronLeft} from "lucide-react";
import {useRouter} from "next/navigation";

const BackButton =()=>{
    const router =useRouter()
    return(
        <Button className={"w-fit"} onClick={()=>{
            router.back()
        }}><ChevronLeft/> Back</Button>
    )
}
export default BackButton