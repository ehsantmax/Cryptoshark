"use client";

import { Button } from "@/components/ui/button";
import Home_Icon from "@/assets/icons/homeicon";
import { StarFill_Icon } from "@/assets/icons/staricon";
import Search_Icon from "@/assets/icons/searchicon";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect, useRef } from "react";

const links = [
  {
    id: 1,
    content: <Home_Icon />,
    path: "/",
  },
  {
    id: 2,
    content: <StarFill_Icon />,
    path: "/favorite",
  },
];

export default function Nav() {
  const [viewportPosition, setViewportPosition] = useState(0);
  let currentPath = usePathname();
  const time = useRef(null);

  useEffect(() => {
    const scrollHandler = () => {
      setViewportPosition(scrollY);
      time.current = setTimeout(() => {
        setViewportPosition(0);
      }, 5000);
    };
    window.addEventListener("scroll", scrollHandler);
    return () => {
      window.removeEventListener("scroll", scrollHandler);
    };
  }, []);

  return (
    <div className="fixed bottom-0 right-0 left-0 p-5 flex justify-start items-start pointer-events-none z-10">
      <div
        className={`p-1.5 flex gap-1.5 border border-(--modal-border) bg-(--modal-bg) rounded-full shadow-md pointer-events-auto transition-all duration-500 hover:opacity-100 ${viewportPosition > 1 ? "opacity-30" : "opacity-100"}`}
      >
        {links.map((item) => (
          <Button
            key={item.id}
            className={`rounded-full bg-(--button-secondary-bg) ${currentPath == item.path ? `border-(--primary-400)` : `border-(--border-default)`} ${currentPath == item.path ? `text-(--primary-400)` : `text-(--text-primary)`}  hover:text-(--button-secondary-text) hover:bg-(--button-secondary-hover) active:bg-(--button-secondary-active) `}
          >
            <Link
              className="no-underline text-(--text-primary)"
              href={item.path}
            >
              {item.content}
            </Link>
          </Button>
        ))}
      </div>
    </div>
  );
}
