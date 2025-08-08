"use server";

import { gql } from "@apollo/client";
import z, { email, success } from "zod";
import INSERT_USER from "@/graphql/mutations/insertUser.gql";
import GET_USER from "@/graphql/queries/getUserByEmail.gql";
import client from "@/lib/apollo-client";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { NextResponse } from "next/server";
import dotenv from "dotenv";
import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { SignupActionType } from "@/components/forms/signup-form";

dotenv.config({
    path: ".env",
});

const formDataSchema = z.object({
    name: z.string().min(3, { error: "Name is too short!" }),
    email: z.email({ error: "Please provide the valid email!" }),
    password: z.string().min(5, { error: "Password is weak!" }),
    role:z.enum(['student','professor'])
});

export async function Signup(
    prevState: unknown,
    formdata: FormData
): Promise<SignupActionType> {
    try {
        const parsed = formDataSchema.safeParse({
            name: formdata.get("name"),
            email: formdata.get("email"),
            password: formdata.get("password"),
            role:formdata.get("role")
        });

        if (!parsed.success) {
            return {
                errors: parsed.error.flatten().fieldErrors,
                state: "failed",
                data: Object.fromEntries(formdata.entries()) as {
                    name: string;
                    email: string;
                    password: string;
                },
            };
        }

        // console.log(parsed.success, 41);

        const checkExistingUser = await client.query<{
            users: { name: string; email: string; id: string }[];
        } | null>({
            query: GET_USER,
            variables: { email: parsed.data.email },
        });

        if (checkExistingUser.data?.users.length !== 0) {
            return {
                state: "failed",
                message: "User already exists!",
                data: Object.fromEntries(formdata.entries()) as {
                    name: string;
                    email: string;
                    password: string;
                },
            };
        }

        const hashPassword = await bcrypt.hash(parsed.data.password, 10);

        const { data, errors } = await client.mutate<{
            insert_users_one: {
                name: string;
                email: string;
                password: string;
                id: string;
                role:string;
            };
        }>({
            mutation: INSERT_USER,
            variables: {
                name: parsed.data.name,
                email: parsed.data.email,
                password: hashPassword,
                role:parsed.data.role
            },
        });

        // console.log(
        //     54,
        //     errors,
        //     data?.insert_users_one.id,
        //     process.env.TOKEN_SECRET
        // );

        if (errors) {
            return {
                state: "failed",
                message: errors[0].message,
                data: Object.fromEntries(formdata.entries()) as {
                    name: string;
                    email: string;
                    password: string;
                },
            };
        }

        const token = jwt.sign(
            {
                name: data?.insert_users_one?.name,
                email: data?.insert_users_one?.email,
                id: data?.insert_users_one?.id,
                role:data?.insert_users_one.role
            },
            process.env.TOKEN_SECRET!
            // { expiresIn: '1h' }
        );

        // console.log(64, data, token);

        const cookeie = await cookies();

        cookeie.set("token", token);

        return { message: "Signedup Successfuly", state: "success" };
    } catch (error) {
        return { message: "An unexpected error occurred.", state: "failed" };
    }
}

export async function Login(
    prevState: unknown,
    formdata: FormData
): Promise<{
    errors?: { email?: string[] | string; password?: string[] | string };
    state?: "stale" | "success" | "failed";
    message?: string;
    data?: { name: string; email: string; password: string };
}> {
    try {
        const parsed = formDataSchema
            .extend({ name: z.string().optional(), role:z.enum([]).optional() })
            .safeParse({
                email: formdata.get("email"),
                password: formdata.get("password"),
            });

        console.log(parsed);

        if (!parsed.success) {
            return {
                errors: parsed.error.flatten().fieldErrors,
                data: Object.fromEntries(formdata.entries()) as {
                    name: string;
                    email: string;
                    password: string;
                },
            };
        }

        const checkExistingUser = await client.query<{
            users: { name: string; email: string; id: string; password: string; role:'student' | 'professor' }[];
        } | null>({
            query: GET_USER,
            variables: { email: parsed.data.email },
        });

        console.log(48, checkExistingUser);

        if (checkExistingUser.data?.users.length == 0) {
            return {
                state: "failed",
                message: "User not found!",
                data: Object.fromEntries(formdata.entries()) as {
                    name: string;
                    email: string;
                    password: string;
                },
            };
        }

        const comparePass = await bcrypt.compare(
            parsed.data.password,
            checkExistingUser.data?.users[0].password || ""
        );

        if (!comparePass) {
            return {
                state: "failed",
                message: "Invalid password!",
                data: Object.fromEntries(formdata.entries()) as {
                    name: string;
                    email: string;
                    password: string;
                },
            };
        }

        const cookie = await cookies();

        const token = jwt.sign(
            {
                email: checkExistingUser.data?.users[0].email,
                id: checkExistingUser.data?.users[0].id,
                name: checkExistingUser.data?.users[0].name,
                role: checkExistingUser.data?.users[0].role
            },
            process.env.TOKEN_SECRET!
        );

        cookie.set("token", token);

        return { state: "success", message: "Successfuly Logedin" };
    } catch (error) {
        return {
            message: "An unexpected error occurred.",
            state: "failed",
            data: Object.fromEntries(formdata.entries()) as {
                name: string;
                email: string;
                password: string;
            },
        };
    }
}

export async function Logout() {
    try {
        const cookeie = await cookies();

        cookeie.delete("token");
    } catch (error: any) {
        throw Error(error.message);
    }
}

export async function decodeJWT() {
    try {
        const cookie = await cookies();

        const token = cookie.get("token");

        if (!token) {
            return { message: "Token not found", success: false };
        }

        const currentUser = jwt.verify(token.value, process.env.TOKEN_SECRET!);

        // console.log(currentUser)

        if (currentUser) {
            return { message: "Token is decoded", success: true, data: currentUser as { name: string; id: string; email: string; role:'student' | 'professor' } };
        }
    } catch (error: any) {
        return { message: error.message, success: false };
    }
}
