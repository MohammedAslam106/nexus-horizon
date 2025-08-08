'use client';

import { useActionState, useEffect } from "react"
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { updateCourse } from "@/actions";
import { Button } from "../ui/button";
import { Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";

interface EditCourseFormProps {
    id: string;
    title: string; description: string; level: 'beginner' | 'intermediate' | 'advanced';
}

export type EditCourseType = {
    errors?: {
        title?: string[] | string;
        description?: string[] | string;
        level?: string[] | string;
        course_id?: string[] | string
    };
    state?: "stale" | "success" | "failed";
    message?: string;
    data?: {
        title: string;
        description: string;
        level: string;
        course_id?: string;
    };
};

export default function EditCourseForm({ id, title, description, level }: EditCourseFormProps) {
    const [state, formAction, isLoading] = useActionState<EditCourseType, FormData>(
        updateCourse,
        { state: 'stale' }
    )

    const router = useRouter();

    useEffect(() => {
        if (state.state == "failed" && !state.errors) {
            alert(state.message);
        } else if (state.state == "success") {
            alert(state.message);
            router.push("/");
        }
    }, [state]);
    return (
        <div className=" max-w-md mx-auto bg-white rounded-lg shadow-md p-8 w-full ">
            <form action={formAction} className=" w-full space-y-6">
                <h2 className="text-2xl font-bold text-center mb-4">Edit Course</h2>

                <div>
                    <Label htmlFor="course_id" className="block mb-1 font-medium">
                        Course ID
                    </Label>
                    <input
                        id="course_id"
                        name="course_id"
                        placeholder="Course ID"
                        // value={form.name}
                        // onChange={handleChange}
                        value={state.data?.course_id || id}
                        readOnly={true}
                        className=" flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                        required
                    />

                    <p className=" text-red-400 py-2 text-sm text-center">
                        {state.errors?.course_id}
                    </p>
                </div>
                <div>
                    <Label htmlFor="title" className="block mb-1 font-medium">
                        Title
                    </Label>
                    <Input
                        id="title"
                        name="title"
                        placeholder="Title"
                        // value={form.name}
                        // onChange={handleChange}
                        defaultValue={state.data?.title || title}
                        className="w-full"
                        required
                    />

                    <p className=" text-red-400 py-2 text-sm text-center">
                        {state.errors?.title}
                    </p>
                </div>

                <div>
                    <Label htmlFor="description" className="block mb-1 font-medium">
                        description
                    </Label>
                    <Input
                        id="description"
                        name="description"
                        type="description"
                        placeholder="you@example.com"
                        // value={form.description}
                        // onChange={handleChange}
                        defaultValue={state.data?.description || description}
                        className="w-full"
                        required
                    />

                    <p className=" text-red-400 py-2 text-sm text-center">
                        {state.errors?.description}
                    </p>
                </div>

                <div>
                    <Label htmlFor="level" className="block mb-1 font-medium">
                        Level
                    </Label>
                    <select
                        id="level"
                        name="level"
                        defaultValue={state.data?.level || level || "beginner"}
                        className="w-full border rounded-md p-2"
                    >
                        <option value="beginner">Beginner</option>
                        <option value="intermediate">Intermediate</option>
                        <option value="advanced">Advanced</option>
                    </select>
                    <p className=" text-red-400 py-2 text-sm text-center">
                        {state.errors?.level}
                    </p>
                </div>

                <Button
                    disabled={isLoading || state.state == "success"}
                    type="submit"
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded transition"
                >
                    {isLoading ? (
                        <Loader2 size={16} className=" text-white animate-spin" />
                    ) : (
                        "Save Changes"
                    )}
                </Button>
            </form>
        </div>
    )
}