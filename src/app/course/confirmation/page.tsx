import { CheckCircle2 } from "lucide-react";

interface pageProps{
    
}

export default function page({}:pageProps ){
    return(
        <div className=''>
            <div className=" w-full min-h-[calc(100vh-100px)] flex justify-center items-center px-4 py-2.5">
                <div className=" w-fit px-6 py-4 flex flex-col justify-center items-center gap-4 shadow-md rounded-md bg-background/50 backdrop-blur-md">
                    <h1 className=" text-2xl font-semibold text-center">Course Confirmation</h1>
                    <CheckCircle2 className=" w-16 h-16 text-green-500" />
                    <p className=" text-center mt-4">You have successfuly enrolled to this course.</p>
                </div>
            </div>
        </div>
    )
}