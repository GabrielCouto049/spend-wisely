import { NavLink } from "react-router";

import { cn } from "@/libs/cn";
import { routeIcons } from "@/libs/routeIcons";
import { navigationRoutes } from "@/routes/appRoutes";

type PageLinkProps = Pick<(typeof navigationRoutes)[number], "label" | "path">;

export default function MobileNavBar() {
  return (
    <nav
      aria-label="Navegação inferior"
      className="fixed inset-x-0 bottom-0 z-10 flex w-full items-center justify-around gap-group-gap border-t border-border-soft bg-neutral-100/90 px-card-inset pt-card-inset pb-[max(env(safe-area-inset-bottom),var(--spacing-card-inset))] shadow-soft backdrop-blur-sm sm:hidden"
    >
      {navigationRoutes.map(({ label, path }) => (
        <PageLink key={path} label={label} path={path} />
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
          "flex flex-1 flex-col items-center justify-center gap-badge-inset rounded-sm border-transparent p-control-block text-caption text-neutral-700 transition-colors hover:bg-neutral-200 hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-base-600",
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
