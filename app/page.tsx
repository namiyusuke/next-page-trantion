"use client";
import { useTransition } from "@/context/TransitionContext";
import { useGSAP } from "@gsap/react";
import Image from "next/image";
import { useRef } from "react";

export default function Home() {
  const { setEntryAnimations } = useTransition();
  const conainerRef = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    setEntryAnimations((tl) => {
      tl.fromTo(
        ".title",
        {
          yPercent: 100,
          duration: 0.7,
          rotate: "20deg",
          transformOrigin: "left bottom",
        },
        {
          yPercent: 0,
          duration: 0.7,
          rotate: "0deg",
          ease: "back.inOut",
        }
      ).fromTo(
        ".paragraph",
        {
          yPercent: 100,
          duration: 0.7,
          rotate: "20deg",
          transformOrigin: "left bottom",
        },
        {
          yPercent: 0,
          duration: 0.7,
          rotate: "0deg",
          ease: "back.inOut",
        },
        "<"
      );
    });
  });
  return (
    <div
      ref={conainerRef}
      className="flex flex-col gap-1.5 min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black"
    >
      <div className="overflow-hidden">
        <h1 className="title text-8xl leading-none font-bold uppercase mb-5">Home</h1>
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
