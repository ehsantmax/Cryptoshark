import { useId } from "react";

export default function SettingsMenuItem({
  icon,
  title,
  description,
  renderControl,
}) {
  const controlId = useId();

  return (
    <div className="flex items-center justify-between gap-4 rounded-sm px-2 py-2 transition-colors hover:bg-(--nav-item-hover-bg)">
      <label
        htmlFor={controlId}
        className="flex min-w-0 flex-1 cursor-pointer items-center gap-3"
      >
        {icon && (
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-(--border-default) text-(--nav-item-text)">
            {icon}
          </span>
        )}
        <span className="min-w-0">
          <span className="block text-sm font-medium leading-none">
            {title}
          </span>
          {description && (
            <span className="mt-1.5 block text-xs text-(--nav-item-text)">
              {description}
            </span>
          )}
        </span>
      </label>
      {renderControl(controlId)}
    </div>
  );
}
