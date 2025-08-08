import SignupForm from "@/components/forms/signup-form";

interface pageProps {}

export default function page({}: pageProps) {
  return (
    <div className=" w-full min-h-[calc(100vh-80px)] flex justify-center items-center px-4 py-2.5">
      <div className=" w-full ">
        <SignupForm />
      </div>
    </div>
  );
}
