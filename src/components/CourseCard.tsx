import { Course } from "@/app/page";
import Image from "next/image";
import Link from "next/link";

interface CourseCardProps extends Course{
    
}

export default function CourseCard({id,title,level,description,created_at,updated_at}:CourseCardProps ){
    return(
        <Link href={`/course/${id}`} className=' w-full rounded-md shadow shadow-foreground'>
            <div className=" flex flex-col items-start justify-center gap-1 px-2 py-1.5">
                <Image unoptimized className=" w-full h-60 rounded-lg" src={`https://ui-avatars.com/api/?name=${title}&size=128&background=random`} width={100} height={100} alt={'Course-Img'} />

                <div className=" mt-1 px-4 py-1.5 border border-foreground/50 rounded-md w-full flex flex-col justify-center items-start gap-2.5">
                    <div className=" w-full flex justify-between items-center gap-1">
                        <p className=" text-lg font-semibold line-clamp-1">
                            {title}
                        </p>
                        <p className={` ${level}`} >{level.toLocaleUpperCase()}</p>
                    </div>
                    <p className=" text-sm line-clamp-2">
                        {description}
                    </p>
                </div>
            </div>
        </Link>
    )
}