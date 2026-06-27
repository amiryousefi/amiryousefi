"use client";

import dynamic from "next/dynamic";

export const HeroScene = dynamic(
  () => import("./HeroScene").then((mod) => mod.HeroScene),
  {
    ssr: false,
    loading: () => (
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-accent-cyan/5 via-transparent to-transparent" />
    ),
  }
);
