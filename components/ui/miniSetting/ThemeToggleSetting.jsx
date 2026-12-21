import { Moon, Sun } from "lucide-react";
import SettingsMenuItem from "./SettingsMenuItem";
import Switch from "./Switch";
import { useDispatch, useSelector } from "react-redux";
import { setTheme } from "@/redux/store/settingSlice";

export default function ThemeToggleSetting() {
  const setting = useSelector((state) => state.setting);
  const dispatch = useDispatch();
  const changeThemeHandler = (e) => {
    console.log(e);
    dispatch(setTheme(e ? "dark" : "light"));
  };

  return (
    <SettingsMenuItem
      icon={
        setting.theme.status === "dark" ? (
          <Moon className="h-4 w-4" />
        ) : (
          <Sun className="h-4 w-4" />
        )
      }
      title="Theme"
      description={
        setting.theme.status === "dark"
          ? "Using the dark theme"
          : "Using the light theme"
      }
      renderControl={(controlId) => (
        <Switch
          id={controlId}
          label="Toggle dark mode"
          checked={setting.theme.status === "dark"}
          onCheckedChange={changeThemeHandler}
        />
      )}
    />
  );
}
