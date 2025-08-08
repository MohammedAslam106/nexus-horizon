import Image from "next/image";
import client from "@/lib/apollo-client";
import { gql } from "@apollo/client";
import { decodeJWT } from "./(auth)/_actions";
import GET_COURSES from '@/graphql/queries/getCourses.gql';
import { Loader2 } from "lucide-react";
import CourseCard from "@/components/CourseCard";


export type Course= {
  id:string;
  title:string;
  description:string;
  level:'beginner' | 'intermediate' | 'advanced';
  created_at: Date;
  updated_at: Date;
}

export default async function Home() {

  const currentUser = await decodeJWT();

//   const coursesQuery = gql`
//   query GetCourses {
//     courses {
//         id
//         title
//         description
//         level
//         created_at
//         updated_at
//     }
// }
//   `

  const {data,loading} = await client.query<{courses:Course[]}>({
    query: GET_COURSES,
  });

  if(loading){
    return(
      <div className=" min-h-[calc(100vh-80px)] flex items-center justify-center">
        <Loader2 className=" animate-spin h-10 w-10 text-blue-500" />
      </div>
    )
  }

  return (
    <div className=" w-full px-4 py-6">
      <div className=" w-full grid grid-cols-[repeat(auto-fit,minmax(0,350px))] xl:grid-cols-[repeat(3,350px)] max-w-6xl mx-auto gap-5">
          {
            data.courses.map((item)=>{
              return(
              <CourseCard {...item} key={item.id} />
            )
            })
          }
      </div>
    </div>
  );
}
