"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

const sidebarLinks = [
  { href: "/home", label: "Dashboard", icon: "🏠" },
  { href: "/workout", label: "Workout", icon: "🏋️" },
  { href: "/diet", label: "Diet", icon: "🥗" },
  { href: "/cardio", label: "Cardio", icon: "🏃" },
  { href: "/ranking", label: "Ranking", icon: "🏆" },
  { href: "/profile", label: "Profile", icon: "👤" },
  { href: "/settings", label: "Settings", icon: "⚙️" },
];

function NavLink({
  href,
  label,
  icon,
  isActive,
}: {
  href: string;
  label: string;
  icon: string;
  isActive: boolean;
}) {
  return (
    <Link
      href={href}
      className={`
        flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200
        ${
          isActive
            ? "bg-accent-muted text-accent-primary font-medium glow-border"
            : "text-text-secondary hover:text-text-primary hover:bg-elevated"
        }
      `}
    >
      <span className="text-lg">{icon}</span>
      <span className="hidden lg:inline">{label}</span>
    </Link>
  );
}

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="flex min-h-dvh bg-base">
      {/* Sidebar — Desktop */}
      <aside className="hidden md:flex flex-col w-[260px] border-r border-border-subtle bg-surface p-4 gap-1 fixed inset-y-0 left-0 z-30">
        {/* Logo */}
        <div className="flex items-center gap-2 px-4 py-4 mb-4">
          <div className="w-8 h-8 rounded-lg accent-gradient flex items-center justify-center">
            <span className="text-white font-display font-bold text-sm">Q</span>
          </div>
          <span className="font-display text-xl font-bold text-text-primary">
            QuestFit
          </span>
        </div>

        {/* Nav Links */}
        <nav className="flex flex-col gap-1 flex-1">
          {sidebarLinks.map((link) => (
            <NavLink
              key={link.href}
              {...link}
              isActive={pathname === link.href || pathname.startsWith(`${link.href}/`)}
            />
          ))}
        </nav>

        {/* User pill — placeholder */}
        <div className="glass-card p-3 flex items-center gap-3 mt-4">
          <div className="w-9 h-9 rounded-full bg-elevated animate-pulse" />
          <div className="flex-1 min-w-0">
            <div className="h-4 w-20 rounded bg-elevated animate-pulse" />
            <div className="h-3 w-14 rounded bg-elevated animate-pulse mt-1" />
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 md:ml-[260px] pb-20 md:pb-0">
        <div className="max-w-5xl mx-auto p-4 lg:p-6">{children}</div>
      </main>

      {/* Bottom Nav — Mobile */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-surface border-t border-border-subtle">
        <div className="flex items-center justify-around py-2">
          {sidebarLinks.slice(0, 5).map((link) => {
            const isActive =
              pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`
                  flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-lg transition-colors
                  ${
                    isActive
                      ? "text-accent-primary"
                      : "text-text-muted hover:text-text-secondary"
                  }
                `}
              >
                <span className="text-lg">{link.icon}</span>
                <span className="text-[10px]">{link.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
