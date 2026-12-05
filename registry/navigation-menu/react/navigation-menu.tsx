import * as React from "react";
import { cn } from "@/lib/utils";

// Each trigger is a Bootstrap menu toggle (data-bs-toggle="menu"); Bootstrap's
// menu.js opens the panel below it on click and closes it on Escape or an outside
// click. Panels are grids: give NavigationMenuContent grid-cols-* utilities
// (md:grid-cols-2 …) and a width.

function NavigationMenu({ className, ...props }: React.ComponentProps<"nav">) {
  return <nav data-slot="navigation-menu" className={cn("navigation-menu", className)} {...props} />;
}

function NavigationMenuList({ className, ...props }: React.ComponentProps<"ul">) {
  return <ul data-slot="navigation-menu-list" className={cn("nav navigation-menu-list", className)} {...props} />;
}

function NavigationMenuItem({ className, ...props }: React.ComponentProps<"li">) {
  return <li data-slot="navigation-menu-item" className={cn("nav-item navigation-menu-item", className)} {...props} />;
}

function navigationMenuTriggerStyle({ className }: { className?: string } = {}) {
  return cn("navigation-menu-trigger", className);
}

function NavigationMenuTrigger({ className, children, ...props }: React.ComponentProps<"button">) {
  return (
    <button
      type="button"
      data-slot="navigation-menu-trigger"
      data-bs-toggle="menu"
      data-bs-offset="0,6"
      aria-expanded={false}
      className={navigationMenuTriggerStyle({ className })}
      {...props}
    >
      {children}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="m6 9 6 6 6-6" />
      </svg>
    </button>
  );
}

function NavigationMenuContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="navigation-menu-content" className={cn("menu navigation-menu-content", className)} {...props} />;
}

type NavigationMenuLinkProps = React.ComponentProps<"a"> & {
  /** The current page: highlighted and announced with aria-current="page". */
  active?: boolean;
  /** Render the single child (e.g. Next.js <Link>) with the link's props. */
  asChild?: boolean;
};

function NavigationMenuLink({ className, active, asChild = false, children, ...props }: NavigationMenuLinkProps) {
  const classes = cn("navigation-menu-link", active && "active", className);
  const attrs = {
    "data-slot": "navigation-menu-link",
    "data-active": active || undefined,
    "aria-current": active ? ("page" as const) : undefined,
    ...props,
  };
  if (asChild && React.isValidElement<{ className?: string }>(children)) {
    return React.cloneElement(children, {
      ...attrs,
      className: cn(classes, children.props.className),
    } as React.Attributes & { className: string });
  }
  return (
    <a className={classes} {...attrs}>
      {children}
    </a>
  );
}

export {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuTrigger,
  NavigationMenuContent,
  NavigationMenuLink,
  navigationMenuTriggerStyle,
};
