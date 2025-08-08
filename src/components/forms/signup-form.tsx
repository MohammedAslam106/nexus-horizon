"use client";

import { useActionState, useEffect, useState } from "react";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Button } from "../ui/button";
import { Signup } from "@/app/(auth)/_actions";
import { Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import Link from "next/link";

interface SignupFormProps {}

export type SignupActionType = {
  errors?: {
    name?: string[] | string;
    email?: string[] | string;
    password?: string[] | string;
    role?: string[] | string;
  };
  state: "stale" | "success" | "failed";
  message?: string;
  data?: {
    name: string;
    email: string;
    password: string;
    role?: "student" | "professor"; // Added role to the data type
  };
};

export default function SignupForm({}: SignupFormProps) {
  // const [form, setForm] = useState({
  //     name: "",
  //     email: "",
  //     password: "",
  // });
  // const [submitted, setSubmitted] = useState(false);

  // function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
  //     setForm({ ...form, [e.target.name]: e.target.value });
  // }

  const [state, formAction, isLoading] = useActionState<
    SignupActionType,
    FormData
  >(Signup, {
    state: "stale",
  });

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
    <div className=" max-w-md mx-auto bg-white rounded-lg shadow-md p-8 ">
      <form action={formAction} className=" w-full space-y-6">
        <h2 className="text-2xl font-bold text-center mb-4">Sign Up</h2>

        <div>
          <Label htmlFor="name" className="block mb-1 font-medium">
            Name
          </Label>
          <Input
            id="name"
            name="name"
            placeholder="Your name"
            // value={form.name}
            // onChange={handleChange}
            defaultValue={state.data?.name}
            className="w-full"
            required
          />

          <p className=" text-red-400 py-2 text-sm text-center">
            {state.errors?.name}
          </p>
        </div>

        <div>
          <Label htmlFor="email" className="block mb-1 font-medium">
            Email
          </Label>
          <Input
            id="email"
            name="email"
            type="email"
            placeholder="you@example.com"
            // value={form.email}
            // onChange={handleChange}
            defaultValue={state.data?.email}
            className="w-full"
            required
          />

          <p className=" text-red-400 py-2 text-sm text-center">
            {state.errors?.email}
          </p>
        </div>

        <div>
          <Label htmlFor="password" className="block mb-1 font-medium">
            Password
          </Label>
          <Input
            id="password"
            name="password"
            type="password"
            placeholder="Password"
            // value={form.password}
            // onChange={handleChange}
            defaultValue={state.data?.password}
            className="w-full"
            required
          />

          <p className=" text-red-400 py-2 text-sm text-center">
            {state.errors?.password}
          </p>
        </div>

        <div>
          <Label htmlFor="role" className="block mb-1 font-medium">
            Role
          </Label>
          <select
            id="role"
            name="role"
            defaultValue={state.data?.role || "student"}
            className="w-full border rounded-md p-2"
          >
            <option value="student">Student</option>
            <option value="professor">Professor</option>
          </select>
        </div>

        <Button
          disabled={isLoading || state.state == "success"}
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded transition"
        >
          {isLoading ? (
            <Loader2 size={16} className=" text-white animate-spin" />
          ) : (
            "Sign Up"
          )}
        </Button>
      </form>

      <Link
        href={"/login"}
        className=" text-sm font-semibold text-blue-600 hover:text-blue-500 mt-4 block text-center"
      >
        Already have an account? Login
      </Link>
    </div>
  );
}
