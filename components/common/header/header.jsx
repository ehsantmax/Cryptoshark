"use client";

import SharkIcon from "@/assets/icons/sharkIcon";
import { useState } from "react";
import GearIcon from "@/assets/icons/gearIcon";
import Button from "@/components/ui/button/button";
import SettingsMenu from "@/components/ui/miniSetting/SettingsMenu";
import ThemeToggleSetting from "@/components/ui/miniSetting/ThemeToggleSetting";

export default function Header() {
  const [tooltipState, settooltipState] = useState({
    isActive: false,
  });

  const activeHandler = () => {
    settooltipState((prev) => ({ isActive: !prev.isActive }));
  };

  return (
    <div className="p-2.5 px-6 border-b border-(--nav-border) bg-(--nav-bg) flex justify-between items-center">
      <div className="flex justify-center items-center gap-0.5">
        <SharkIcon width={"50px"} height={"50px"} />
        <h1 className="font-bold text-2xl">Crypto Shark</h1>
      </div>
      <div className="flex justify-center items-center">
        <SettingsMenu title="Settings">
          <ThemeToggleSetting />
        </SettingsMenu>
      </div>
    </div>
  );
}
