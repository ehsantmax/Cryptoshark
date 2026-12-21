"use client";
import { ReactNode } from "react";

interface ButtonProps {
  icon: ReactNode,
  content: string | ReactNode | null,
  dynamicStatus?: "element-hover",
  event: object,
  customeClass?: string
}

export default function Button({
  icon,
  content = null,
  dynamicStatus,
  event,
  customeClass = "",
} : ButtonProps) {
  return (
    <button
      className={`min-w-10 h-10 bg-(--button-secondary-bg) rounded-full border border-(--border-default) flex justify-center items-center gap-1.5 p-2 transition-all hover:[&_span]:flex hover:bg-(--button-secondary-hover) active:bg-(--button-secondary-active) active:scale-95 ${customeClass}`}
      {...event}
    >
      {icon}
      <span className={dynamicStatus === "element-hover" ? "hidden" : "flex"}>
        {content}
      </span>
    </button>
  );
}
