import { useEffect, useRef, useState } from "react";
import { Settings } from "lucide-react";
import GearIcon from "@/assets/icons/gearIcon";
import Button from "../button/button";

export default function SettingsMenu({ title = "Settings", children }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuContainerRef = useRef(null);

  useEffect(() => {
    if (!isMenuOpen) return;

    function handlePointerDownOutside(event) {
      if (!menuContainerRef.current?.contains(event.target)) {
        setIsMenuOpen(false);
      }
    }

    function handleEscapeKey(event) {
      if (event.key === "Escape") setIsMenuOpen(false);
    }

    document.addEventListener("mousedown", handlePointerDownOutside);
    document.addEventListener("keydown", handleEscapeKey);
    return () => {
      document.removeEventListener("mousedown", handlePointerDownOutside);
      document.removeEventListener("keydown", handleEscapeKey);
    };
  }, [isMenuOpen]);

  return (
    <div
      ref={menuContainerRef}
      className="relative inline-block text-(--text-primary)"
    >
      <Button
        content={
          <GearIcon
            className={`h-4 w-4 transition-transform duration-300 ${isMenuOpen ? "rotate-45" : ""}`}
          />
        }
        event={{ onClick: () => setIsMenuOpen((wasOpen) => !wasOpen) }}
      />

      <div
        role="dialog"
        aria-label={title}
        aria-hidden={!isMenuOpen}
        className={`
          absolute right-0 top-full z-50 mt-2 w-72 origin-top-right rounded-lg border p-1
          border-(--nav-border) shadow-md bg-(--nav-bg)
          transition duration-150 ease-out
          ${
            isMenuOpen
              ? "visible scale-100 opacity-100"
              : "invisible pointer-events-none scale-95 opacity-0"
          }
        `}
      >
        <div className="px-2 py-1.5 text-sm font-semibold">{title}</div>
        <div className="-mx-1 mb-1 h-px bg-(--nav-item-hover-bg)" />
        {children}
      </div>
    </div>
  );
}
