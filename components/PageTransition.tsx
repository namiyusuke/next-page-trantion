"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useTransition } from "@/context/TransitionContext";

export default function PageTransition({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { getEntryAnimations } = useTransition();
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const isTransitioning = useRef<boolean>(null);
  const hasPlayedInitial = useRef<boolean>(null);
  const precviousPathname = useRef<string | null>(null);
  useEffect(() => {
    if (hasPlayedInitial.current && !isTransitioning.current) {
      return;
    }
    playEntryAnimation();
    hasPlayedInitial.current = false;
  }, [pathname]);
  const playEntryAnimation = () => {
    const entryAnimationsFn = getEntryAnimations();
    const isRouteChange = precviousPathname.current !== null;
    console.log(precviousPathname.current);
    console.log(isRouteChange);
    const entryTL = gsap.timeline({
      onComplete: () => {
        isTransitioning.current = false;
        precviousPathname.current = pathname;
      },
    });
    if (isRouteChange) {
      entryTL
        .set(overlayRef.current, {
          translateY: "100%",
          scale: 0.5,
          rotate: 30,
        })
        .to(overlayRef.current, {
          translateY: "0%",
          scale: 1,
          rotate: 0,
          duration: 0.8,
          ease: "power2.inOut",
        });
    }
    entryTL.to(".page-content", {
      opacity: 1,
      duration: 0.5,
      ease: "power2.inOut",
    });
    if (entryAnimationsFn) {
      if (entryAnimationsFn.length > 0) {
        const pageTl = gsap.timeline();
        const timelineFn = entryAnimationsFn as (tl: gsap.core.Timeline) => void;
        timelineFn(pageTl);
        entryTL.add(pageTl, "<");
      } else {
        const freeFn = entryAnimationsFn as () => void;
        entryTL.call(
          () => {
            freeFn();
          },
          [],
          "<"
        );
      }
    }

    entryTL.play();
  };
  useEffect(() => {
    const handleClick = (e: Event) => {
      e.preventDefault();
      const href = (e.currentTarget as HTMLAnchorElement).getAttribute("href");
      if (href) {
        const url = new URL(href, window.location.origin).pathname;
        if (url !== pathname && !isTransitioning.current) {
          isTransitioning.current = true;
          hasPlayedInitial.current = false;
          exitPage(url);
        }
      }
    };
    const links = document.querySelectorAll('a[href^="/"]');
    links.forEach((link) => {
      link.addEventListener("click", handleClick);
    });
    return () => {
      links.forEach((link) => {
        link.removeEventListener("click", handleClick);
      });
    };
  }, [pathname]);
  const exitPage = (url: string) => {
    const entryTL = gsap.timeline({
      onComplete: () => {
        router.push(url);
      },
    });
    entryTL.to(".page-content", {
      opacity: 0,
      duration: 0.5,
      ease: "power2.inOut",
    });
    entryTL.to(
      overlayRef.current,
      {
        translateY: "-200%",
        rotate: -30,
        scale: 0.5,
        duration: 1.2,
        ease: "power2.inOut",
      },
      "-=.3"
    );
    entryTL.play();
  };
  return (
    <>
      <div ref={overlayRef} className="transition-overlay fixed top-0 left-0 -z-10 h-full w-full bg-[#2b3037]"></div>
      {children}
    </>
  );
}
