"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Compass, Heart, UserRound } from "lucide-react";
import { useFavorites } from "@/context/favorites-context";

const links = [
  { href: "/", label: "Inicio", icon: Compass },
  { href: "/experiences", label: "Experiencias", icon: Compass },
  { href: "/favorites", label: "Favoritos", icon: Heart },
  { href: "/profile", label: "Perfil", icon: UserRound },
];

export function Navbar() {
  const pathname = usePathname();
  const { favoritesCount } = useFavorites();

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Link href="/" className="text-xl font-semibold tracking-tight text-slate-900">
          Wanderlust Labs
        </Link>
        <nav className="flex items-center gap-1 rounded-full border border-slate-200 bg-white p-1">
          {links.map(({ href, label, icon: Icon }) => {
            const isActive = href === "/" ? pathname === href : pathname.startsWith(href);

            return (
              <Link
                key={href}
                href={href}
                className={`relative inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-medium transition ${
                  isActive
                    ? "bg-slate-900 text-white"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                <Icon className="h-4 w-4" />
                <span className="hidden sm:inline">{label}</span>
                {href === "/favorites" && favoritesCount > 0 && (
                  <span className="absolute -right-1 -top-1 rounded-full bg-rose-500 px-1.5 text-xs text-white">
                    {favoritesCount}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
