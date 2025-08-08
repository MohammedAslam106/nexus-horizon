import { decodeJWT } from "@/app/(auth)/_actions";
import LogoutBtn from "./LogoutBtn";
import Link from "next/link";

interface HeaderProps{
    
}

export default async function Header({}:HeaderProps ){

    const currentUser:any = await decodeJWT() ;
    return(
        <header className=' w-full fixed top-0 left-0 z-50 bg-background/50 shadow-md p-4 backdrop-blur-md'>
            <div className=" w-full flex justify-between items-center gap-4 px-4 py-2.5">
                <Link href={'/'} className=" flex items-center gap-2">
                    <span className=" text-lg font-semibold">Nexus Horizon</span>
                </Link>
                <div className=" flex justify-center items-center gap-4">
                    <p className=" text-sm font-semibold">
                        {currentUser?.data?.name ? `Welcome, ${currentUser.data.name}` : "Please login or signup"}
                    </p>

                    <div>
                        {
                            currentUser?.data?.name ? (
                                <LogoutBtn />
                            ) : null
                        }
                    </div>
                    
                </div>
            </div>
        </header>
    )
}