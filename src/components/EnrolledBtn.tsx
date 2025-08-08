'use client';

import { enrollNewUser } from "@/actions";
import { Button } from "./ui/button";
import { useState } from "react";
import { Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useApolloClient } from '@apollo/client';


interface EnrolledBtnProps {
    id: string;
    enrollmentData?: { id: string, role: "student" | "professor" };
}

export default function EnrolledBtn({ id, enrollmentData }: EnrolledBtnProps) {
    const [isLoading, setIsLoading] = useState(false)
    const router = useRouter()


    const client = useApolloClient();

    async function handleEnrollUser() {
        setIsLoading(true);
        const newEnrollment = await enrollNewUser(id);

        if (newEnrollment.success) {
            alert(newEnrollment.message);
            await client.resetStore(); // Clears cache and refetches active queries
            // router.refresh(); // Optionally, also refresh the page/segment
            router.push(`/course/confirmation`); // Redirect to the course page
        }
        setIsLoading(false);
    }

    return (
        <Button disabled={isLoading || !!enrollmentData} onClick={handleEnrollUser} className=" mt-4 w-full bg-foreground text-background hover:bg-foreground/50 font-bold " >
            {!!enrollmentData ? 'Already Enrolled' : (isLoading ? <Loader2 size={16} className=" animate-spin text-background" /> : 'Enroll Now')}
        </Button>
    )
}