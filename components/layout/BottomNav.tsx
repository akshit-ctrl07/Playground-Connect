"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Compass, Sparkles, Users, Trophy } from "lucide-react";
import { clsx } from "clsx";

const TABS = [
  { href: "/", label: "Home", icon: Home },
  { href: "/explore", label: "Explore", icon: Compass },
  { href: "/ai-generator", label: "AI", icon: Sparkles },
  { href: "/play-together", label: "Play", icon: Users },
  { href: "/achievements", label: "Badges", icon: Trophy },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 glass border-t border-slate-100 shadow-lg md:hidden">
      <div className="flex items-stretch h-16">
        {TABS.map(({ href, label, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={clsx(
                "flex-1 flex flex-col items-center justify-center gap-0.5 transition-all min-h-[44px]",
                active ? "text-coral" : "text-slate-400 hover:text-slate-600"
              )}
            >
              <Icon size={20} strokeWidth={active ? 2.5 : 1.8} />
              <span className={clsx("text-xs font-semibold", active ? "text-coral" : "text-slate-400")}>{label}</span>
              {active && <span className="absolute bottom-0 w-6 h-1 bg-coral rounded-t-full" />}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
