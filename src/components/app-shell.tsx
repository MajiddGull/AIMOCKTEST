"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { ThemeToggle } from "@/components/theme-toggle";

type AppShellProps = {
  children: ReactNode;
};

const navigationItems = [
  { href: "/", label: "Dashboard" },
  { href: "/tests", label: "Tests" },
  { href: "/user", label: "Profile" },
];

export function AppShell({ children }: AppShellProps) {
  const pathname = usePathname();

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-50 text-slate-900 transition-colors duration-300 dark:bg-slate-950 dark:text-slate-100">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-[-8%] top-[-12%] h-80 w-80 rounded-full bg-cyan-200/40 blur-3xl dark:bg-cyan-900/20" />
        <div className="absolute right-[-10%] top-[16%] h-96 w-96 rounded-full bg-teal-200/40 blur-3xl dark:bg-teal-900/20" />
        <div className="absolute bottom-[-8%] left-[20%] h-96 w-96 rounded-full bg-sky-100/50 blur-3xl dark:bg-sky-900/15" />
      </div>

      <header className="sticky top-0 z-30 border-b border-slate-200/70 bg-white/75 backdrop-blur-xl dark:border-slate-800/80 dark:bg-slate-950/65">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-4 sm:px-8">
          <div className="space-y-1">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
              Prep Studio
            </p>
            <h1 className="text-xl font-semibold text-slate-900 dark:text-slate-100">JEE + NEET Planner</h1>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <nav className="rounded-full border border-slate-200/80 bg-white/90 p-1 shadow-sm dark:border-slate-800 dark:bg-slate-900/90">
              <ul className="flex items-center gap-1">
                {navigationItems.map((item) => {
                  const isActive = pathname === item.href;
                  return (
                    <li key={item.href} className="relative">
                      {isActive ? (
                        <motion.span
                          layoutId="nav-active-pill"
                          className="absolute inset-0 rounded-full bg-slate-900 dark:bg-slate-100"
                          transition={{ type: "spring", stiffness: 300, damping: 28 }}
                        />
                      ) : null}
                      <Link
                        href={item.href}
                        className={`relative z-10 block rounded-full px-4 py-2 text-sm font-medium transition-colors sm:px-5 ${
                          isActive
                            ? "text-white dark:text-slate-950"
                            : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
                        }`}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-8 sm:py-10">{children}</main>
    </div>
  );
}
