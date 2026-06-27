"use client";

import dynamic from "next/dynamic";

export const PageScene = dynamic(
  () => import("./PageScene").then((mod) => mod.PageScene),
  { ssr: false }
);
