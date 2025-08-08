'use client'

import { Logout } from "@/app/(auth)/_actions";
import { Button } from "./ui/button";
import { useRouter } from "next/navigation";

interface LogoutBtnProps{
    
}

export default function LogoutBtn({}:LogoutBtnProps ){
    const router = useRouter()

    async function handleLogout() {
        await Logout();

        router.push('/login');
    }
    return(
        <Button className=" bg-foreground text-background font-semibold hover:bg-foreground/50" variant={'destructive'} onClick={handleLogout} >
            Logout
        </Button>
    )
}