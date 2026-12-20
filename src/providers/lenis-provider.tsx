"use client";

import React, { useEffect, useState } from "react";
import { ReactLenis, useLenis } from "lenis/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useMotionPreference } from "@/providers/motion-provider";

gsap.registerPlugin(ScrollTrigger);

type Props = {
  children?: React.ReactNode;
};

function LenisGsapSync() {
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return;

    lenis.on("scroll", ScrollTrigger.update);

    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.off("scroll", ScrollTrigger.update);
      gsap.ticker.remove(raf);
    };
  }, [lenis]);

  return null;
}

const LenisWrapper = ({ children }: Props) => {
  const { isReducedMotion } = useMotionPreference();
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const touchCapable =
      "ontouchstart" in window || navigator.maxTouchPoints > 0;
    setIsTouchDevice(coarse || touchCapable);
  }, []);

  // Disable smooth-scroll hijacking on touch devices and when reduced motion is enabled.
  if (isReducedMotion || isTouchDevice) {
    return <>{children}</>;
  }

  return (
    <ReactLenis root autoRaf={false} options={{ syncTouch: false }}>
      <LenisGsapSync />
      {children}
    </ReactLenis>
  );
};

export default LenisWrapper;
