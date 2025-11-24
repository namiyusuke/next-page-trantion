import Image from "next/image";

export default function ContactPage() {
  return (
    <div className="flex flex-col gap-1.5 min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <div className="overflow-hidden">
        <h1 className="title text-8xl leading-none font-bold uppercase mb-5">CONTACT</h1>
      </div>
      <div className="w-[90%] overflow-hidden lg:max-w-2xl">
        <p className="w-[60%] paragraph mx-auto">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore
          magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.
        </p>
      </div>
    </div>
  );
}
