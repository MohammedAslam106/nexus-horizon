import LoginForm from "@/components/forms/login-form";
import Link from "next/link";

interface pageProps {}

export default function page({}: pageProps) {
  return (
    <div className=" w-full min-h-[calc(100vh-80px)] flex justify-center items-center px-4 py-2.5">
      <div className=" w-full ">
        <LoginForm />
      </div>
    </div>
  );
}
