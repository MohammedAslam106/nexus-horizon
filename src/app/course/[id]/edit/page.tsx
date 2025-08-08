

import EditCourseForm from "@/components/forms/edit-course-form";
import client from "@/lib/apollo-client";
import  GET_COURSE  from "@/graphql/queries/getCourse.gql";
import { Course } from "@/app/page";
import { decodeJWT } from "@/app/(auth)/_actions";
import { redirect } from "next/navigation";

interface pageProps{
    params: Promise<{id:string}>
}

export default async function page({params}:pageProps ){
    const { id } = await params;

    const user = await decodeJWT();

    const {data} = await client.query({
        query:GET_COURSE,
        variables: {id:id,user_id:user?.data?.id}
    })

    const course = data.courses[0] as Course;

    if(user?.data?.role !== 'professor'){ 
        redirect(`/course/${id}`);
    };

    return(
        <div className=' min-h-[calc(100vh-100px)] flex justify-center items-center px-4 py-2.5 w-full'>
            <EditCourseForm {...course} />
        </div>
    )
}