import { NavLink } from "react-router";

import { cn } from "../libs/cn";
import { routeIcons } from "../libs/routeIcons";
import { navigationRoutes } from "../routes/appRoutes";

type PageLinkProps = Pick<(typeof navigationRoutes)[number], "label" | "path">;

export default function Sidebar() {
  return (
    <nav
      aria-label="Navegação principal"
      className="hidden h-full flex-col gap-badge-inset border-r border-border-soft bg-neutral-50 px-control-inset py-panel-inset sm:flex"
    >
      <p className="mb-inline-gap text-caption font-medium tracking-wide text-neutral-500 uppercase">
        Navegação
      </p>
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
          "flex items-center gap-inline-gap rounded-sm px-control-inline py-control-block text-nav-link text-neutral-600 transition-colors hover:bg-neutral-100 hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-base-600",
          isActive &&
            "bg-base-50 text-base-950",
        )
      }
      to={path}
    >
      <Icon aria-hidden="true" className="size-4.5" />
      {label}
    </NavLink>
  );
}
