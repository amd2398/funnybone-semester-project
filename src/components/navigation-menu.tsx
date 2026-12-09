
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export default function NavigationMenu() {
  const pathname = usePathname();

  const navItems = [
    { label: "General", href: "/" },
    { label: "For You", href: "/for-you" },
    { label: "My Likes", href: "/my-likes" },
    { label: "Favorites", href: "/favorites" },
    { label: "Images", href: "/my-images" },
  ];

  return (
    <nav className="hidden sm:flex items-center space-x-2 lg:space-x-4 mx-6">
      {navItems.map((item) => {
        const isActive =
          item.href === "/"
            ? pathname === "/" || pathname?.startsWith("/top-100")
            : pathname === item.href || pathname?.startsWith(item.href);

        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "text-base font-medium transition-colors hover:text-primary",
              isActive ? "text-primary" : "text-muted-foreground"
            )}
          >
            {item.label}
          </Link>
        );
      })}

      <Link
        href="/new"
        className={cn(
          "inline-flex items-center justify-center whitespace-nowrap",
          "rounded-md bg-primary px-4 py-2",
          "text-sm font-medium text-primary-foreground",
          "transition-colors hover:bg-primary/90"
        )}
      >
        + Create
      </Link>
    </nav>
  );
}
