'use server'

import { decodeJWT } from "./app/(auth)/_actions"
import ENROLL_NEW_USER from "@/graphql/mutations/enrollNewUser.gql";
import UPDATE_COURSE from '@/graphql/mutations/updateCourse.gql'
import client from "./lib/apollo-client";
import { revalidatePath } from "next/cache";
import { EditCourseType } from "./components/forms/edit-course-form";
import z from "zod";

const updateCourseSchema = z.object({
    title:z.string().min(3,{error:'Title is too short!'}),
    description:z.string().min(5,{error:'Description is too short!'}),
    level:z.enum(['beginner','intermediate','advanced']),
    course_id:z.uuid()
})

export async function enrollNewUser(course_id:string){
    try {
        const currentUser = await decodeJWT()
    
        if(!currentUser?.data) return {success:false, message:'Token is not valid'};
        
        const newEnrollment = await client.mutate({
            mutation:ENROLL_NEW_USER,
            variables:{user_id:currentUser.data.id, course_id}
        })

        if(newEnrollment.errors){
            return {success:false,message:newEnrollment.errors[0].message}
        }

        revalidatePath(`/course/${course_id}`)

        return {success:true,message:'Successfuly Enrolled'}

    } catch (error:any) {
        return {success:false,message:error.message}
    }
}

export async function updateCourse(
    prevState: unknown,
    formdata: FormData
): Promise<EditCourseType> {
    try {
        const parsedData = updateCourseSchema.safeParse({
            title:formdata.get('title'),
            description:formdata.get('description'),
            level:formdata.get('level'),
            course_id:formdata.get('course_id')
        })

        if(!parsedData.success){
            return {errors: parsedData.error.flatten().fieldErrors,
                state: "failed",data: Object.fromEntries(formdata.entries()) as any}
        }

        const {data,errors} = await client.mutate({
            mutation:UPDATE_COURSE,
            variables:{
                id:parsedData.data.course_id, title: parsedData.data.title, description:parsedData.data.description,level:parsedData.data.level
            }
        })

        if(errors){
            return {state:'failed',message:errors[0].message,data:Object.fromEntries(formdata.entries()) as any}
        }

        return {state:'success',message:'Updated Course Successfuly', data:data?.update_courses?.returning[0]}
    } catch (error) {
        return {state:'stale'}
    }
}