"use client";

import React from "react";
import Image from "next/image";

export default function Splash() {
  return (
    <section className="relative w-full min-h-screen bg-[#050505] flex flex-col items-center justify-center px-4 py-20">
      {/* Splash Image Container - Fully Responsive */}
      <div className="relative w-full h-auto flex items-center justify-center">
        <div className="relative w-56 h-80 sm:w-64 sm:h-96 md:w-80 md:h-[480px] lg:w-96 lg:h-[550px] xl:w-[450px] xl:h-[650px]">
          <Image
            src="/images/sp1.png"
            alt="Splash"
            fill
            className="object-contain object-center"
            priority
            sizes="(max-width: 640px) 90vw, (max-width: 768px) 80vw, (max-width: 1024px) 75vw, 50vw"
          />
        </div>
      </div>

      {/* Fade overlay at bottom */}
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#050505] via-[#050505]/50 to-transparent pointer-events-none" />
    </section>
  );
}
