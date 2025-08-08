"use client";

import { useActionState, useEffect, useState } from "react";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Button } from "../ui/button";
import { Login } from "@/app/(auth)/_actions";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";

interface LoginFormProps {}

export type LoginActionType = {
  errors?: {
    email?: string[] | string;
    password?: string[] | string;
  };
  state?: "stale" | "success" | "failed";
  message?: string;
  data?: { name: string; email: string; password: string };
};

export default function LoginForm({}: LoginFormProps) {
  const [state, formAction, isLoading] = useActionState<
    LoginActionType,
    FormData
  >(Login, {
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
        <h2 className="text-2xl font-bold text-center mb-4">Login</h2>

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

          <p>
            {state.errors?.email && (
              <span className="text-red-500 text-sm text-center">
                {Array.isArray(state.errors.email)
                  ? state.errors.email.join(", ")
                  : state.errors.email}
              </span>
            )}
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

          <p>
            {state.errors?.password && (
              <span className="text-red-500 text-sm text-center">
                {Array.isArray(state.errors.password)
                  ? state.errors.password.join(", ")
                  : state.errors.password}
              </span>
            )}
          </p>
        </div>

        <Button
          disabled={isLoading || state.state == "success"}
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded transition"
        >
          {isLoading ? (
            <Loader2 size={16} className=" animate-spin" />
          ) : (
            "Login"
          )}
        </Button>
      </form>
      <Link
        href={"/signup"}
        className=" text-sm font-semibold text-blue-600 hover:text-blue-500 mt-4 block text-center"
      >
        Create new account
      </Link>
    </div>
  );
}
