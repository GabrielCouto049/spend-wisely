import { NavLink } from "react-router";

import { cn } from "../libs/cn";
import { routeIcons } from "../libs/routeIcons";
import { navigationRoutes } from "../routes/appRoutes";

type PageLinkProps = Pick<(typeof navigationRoutes)[number], "label" | "path">;

export default function Sidebar() {
  return (
    <nav
      aria-label="Navegação principal"
      className="hidden h-full flex-col gap-inline-gap border-r border-border-soft bg-neutral-50 p-panel-inset sm:flex"
    >
      {navigationRoutes.map((route) => (
        <PageLink key={route.path} {...route} />
      ))}
    </nav>
  );
}

function PageLink({ label, path }: PageLinkProps) {
  const Icon = routeIcons[path];
  return (
    <NavLink
      className={({ isActive }) =>
        cn(
          "flex items-center gap-inline-gap rounded-sm px-control-inline py-control-block text-nav-link text-neutral-800 transition-colors hover:bg-neutral-100 hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-base-600",
          isActive && "bg-base-50 text-base-950",
        )
      }
      to={path}
    >
      <Icon aria-hidden="true" className="text-neutral-700" size={18} />
      {label}
    </NavLink>
  );
}