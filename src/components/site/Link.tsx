import { type AnchorHTMLAttributes, type MouseEvent } from "react";

type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  to: string;
  activeProps?: { className?: string };
  activeOptions?: { exact?: boolean };
};

export default function Link({
  to,
  activeProps,
  activeOptions,
  className = "",
  onClick,
  ...props
}: LinkProps) {
  const currentPath =
    typeof window === "undefined" ? "/" : window.location.pathname.replace(/\/+$/, "") || "/";
  const targetPath = to.replace(/\/+$/, "") || "/";
  const isActive = activeOptions?.exact
    ? currentPath === targetPath
    : currentPath === targetPath || currentPath.startsWith(`${targetPath}/`);
  const combinedClassName = [className, isActive ? activeProps?.className : ""]
    .filter(Boolean)
    .join(" ");

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.altKey ||
      event.ctrlKey ||
      event.shiftKey ||
      props.target
    ) {
      return;
    }

    event.preventDefault();
    if (window.location.pathname !== to) {
      window.history.pushState({}, "", to);
      window.dispatchEvent(new Event("app:navigate"));
    }
  };

  return <a href={to} className={combinedClassName} onClick={handleClick} {...props} />;
}
