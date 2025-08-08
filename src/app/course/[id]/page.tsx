import client from "@/lib/apollo-client"
import GET_COURSE_AND_ENROLLMENT from '@/graphql/queries/getCourse.gql'
import { Course } from "@/app/page";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import EnrolledBtn from "@/components/EnrolledBtn";
import { decodeJWT } from "@/app/(auth)/_actions";
import Link from "next/link";

interface pageProps{
    params:Promise<{id:string}>
}

export default async function page({params}:pageProps ){

    const { id } = await params;

    const user = await decodeJWT();

    const {data} = await client.query<{courses:Course[],enrollments:{id:string;role:'student' | 'professor'}[]}>({
        query:GET_COURSE_AND_ENROLLMENT,
        variables:{id:id,user_id:user?.data?.id}
    })
    
    const course = data.courses[0];

    return(
        <div className=' bg-primary w-full max-w-4xl mx-auto px-0 py-2.5'>
            <div className=" flex flex-col items-start justify-center gap-1 px-2 py-1.5">
                <div className=" w-full shadow shadow-foreground rounded-lg">
                    <Image unoptimized className=" w-full h-[50vh] rounded-lg" src={`https://ui-avatars.com/api/?name=${course.title}&size=128&background=random`} width={100} height={100} alt={'Course-Img'} />
                </div>

                <div className=" mt-1 px-4 py-1.5 border border-foreground/50 rounded-md w-full flex flex-col justify-center items-start gap-2.5">
                    <div className=" w-full flex justify-between items-center gap-1">
                        <p className=" text-lg font-semibold">
                            {course.title}
                        </p>
                        <p className={` ${course.level}`} >
                            {course.level.toLocaleUpperCase()}
                        </p>
                    </div>
                    <p className=" text-sm line-clamp-2">
                        {course.description}
                    </p>
                </div>

                <div className=" mt-1 px-4 py-1.5 border border-foreground/50 rounded-md w-full flex flex-col justify-center items-start gap-2.5">
                    <div className=" w-full flex justify-between items-center gap-1">
                        <p>
                            Created at:
                        </p>
                        <p>
                            {new Date(course.created_at).toLocaleDateString()}
                        </p>
                    </div>

                    <div className=" w-full flex justify-between items-center gap-1">
                        <p>
                            Updated at:
                        </p>
                        <p>
                            {new Date(course.updated_at).toLocaleDateString()}
                        </p>
                    </div>
                </div>

                <EnrolledBtn enrollmentData={data.enrollments[0]} id={course.id} />

                {user?.data?.role==='professor' && 
                <Link href={`/course/${course.id}/edit`} className=" w-full bg-foreground text-background px-4 py-2.5 rounded-md flex justify-center items-center gap-2.5 hover:bg-foreground/80 transition-all duration-200 text-sm font-semibold">
                    Edit
                </Link>}
            </div>
        </div>
    )
}