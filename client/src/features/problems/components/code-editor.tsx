"use client";

import dynamic from "next/dynamic";
import { Skeleton } from "@/components/ui/skeleton";

/** Monaco is ~MBs of JS: load it only on the problem page, and only in the browser. */
export const CodeEditor = dynamic(() => import("./code-editor-impl"), {
  ssr: false,
  loading: () => <Skeleton className="h-full min-h-[320px] rounded-none" aria-busy />,
});
