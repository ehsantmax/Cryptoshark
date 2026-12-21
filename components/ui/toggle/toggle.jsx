"use client";

import { useState } from "react";

export default function CryptoThemeToggle({ value = false, onChange }) {
  const [internalValue, setInternalValue] = useState(value);

  const isDark = onChange ? value : internalValue;

  const handleToggle = () => {
    const nextValue = !isDark;

    if (!onChange) setInternalValue(nextValue);
    onChange?.(nextValue);
  };

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      onClick={handleToggle}
      className={`
        relative flex h-12 w-[100px] items-center
        rounded-full border p-1 transition-all duration-300
        ${
          isDark
            ? "border-[#303a35] bg-[#171e1a]"
            : "border-[#e5e9e6] bg-[#f0f3f1]"
        }
      `}
    >
      {/* Sliding indicator */}
      <span
        className={`
          absolute top-1 flex h-10 w-10 items-center
          justify-center rounded-full shadow-lg
          transition-all duration-300 ease-in-out
          ${
            isDark
              ? "left-1 bg-[#c8ff6b] translate-x-0"
              : "left-1 translate-x-[48px] bg-white"
          }
        `}
      >
        {isDark ? (
          <span className="text-xl font-bold text-[#172019]">₿</span>
        ) : (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="h-5 w-5 text-amber-500"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
          </svg>
        )}
      </span>

      {/* Background icons */}
      <span
        className={`
          absolute left-[15px] text-sm font-bold
          transition-opacity duration-200
          ${isDark ? "opacity-0" : "opacity-100"}
        `}
      >
        ₿
      </span>

      <span
        className={`
          absolute right-[15px] text-lg
          transition-opacity duration-200
          ${isDark ? "opacity-100" : "opacity-0"}
        `}
      >
        ☀
      </span>
    </button>
  );
}
