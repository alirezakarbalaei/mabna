'use client'
import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import gsap from "gsap";
import { ChartArrowSvg } from "@/components/svg/ChartArrowSvg";

const Home = () => {
      const router = useRouter();
  const containerRef = useRef<HTMLDivElement>(null);
  const iconRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const particlesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        iconRef.current,
        { scale: 0, rotation: -180, opacity: 0 },
        { scale: 1, rotation: 0, opacity: 1, duration: 1 }
      )
        .fromTo(
          titleRef.current,
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8 },
          "-=0.4"
        )
        .fromTo(
          subtitleRef.current,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8 },
          "-=0.5"
        )
        .fromTo(
          buttonRef.current,
          { y: 20, opacity: 0, scale: 0.9 },
          { y: 0, opacity: 1, scale: 1, duration: 0.6 },
          "-=0.4"
        );

      gsap.to(iconRef.current, {
        y: -8,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.to(buttonRef.current, {
        boxShadow: "0 0 30px rgba(9, 110, 186, 0.4)",
        duration: 1.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      if (particlesRef.current) {
        const particles = particlesRef.current.children;
        Array.from(particles).forEach((particle) => {
          gsap.set(particle, {
            x: gsap.utils.random(-window.innerWidth, window.innerWidth),
            y: gsap.utils.random(-window.innerHeight, window.innerHeight),
            scale: gsap.utils.random(0.5, 1.5),
            opacity: gsap.utils.random(0.1, 0.3),
          });

          gsap.to(particle, {
            x: gsap.utils.random(-window.innerWidth, window.innerWidth),
            y: gsap.utils.random(-window.innerHeight, window.innerHeight),
            duration: gsap.utils.random(8, 16),
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          });
        });
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);
  return (
      <div
      ref={containerRef}
      className="flex flex-1 flex-col items-center justify-center relative overflow-hidden"
    >
      <div ref={particlesRef} className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-[#096eba]"
            style={{ width: 4, height: 4 }}
          />
        ))}
      </div>

      <div className="flex flex-col items-center gap-6 z-10">
        <div
          ref={iconRef}
          className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#096eba] to-[#064a7e] flex items-center justify-center shadow-lg opacity-0"
        >
          <ChartArrowSvg/>
        </div>

        <div className="text-center space-y-2">
          <h1
            ref={titleRef}
            className="text-4xl md:text-5xl font-bold text-foreground opacity-0"
          >
            بازار بورس
          </h1>
          <p
            ref={subtitleRef}
            className="text-muted-foreground text-lg opacity-0"
          >
            داشبورد لحظه‌ای سهام و دارایی‌ها
          </p>
        </div>

        <button
          ref={buttonRef}
          onClick={() => router.push("/currencies")}
          className="mt-4 px-8 py-3 rounded-xl bg-[#096eba] text-white font-medium text-lg
                     hover:bg-[#075a9e] active:scale-95 transition-colors cursor-pointer opacity-0"
        >
          مشاهده دارایی‌ها
        </button>
      </div>
    </div>
  )
}

export default Home