"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Building2,
  Clock,
  CreditCard,
  LayoutDashboard,
  Scale,
  ScanSearch,
  Shield,
  ShieldAlert,
  type LucideIcon,
} from "lucide-react";
import { useLanguage } from "@/components/layout/LanguageProvider";
import { LanguageToggle } from "@/components/shared/LanguageToggle";
import { demoWorker } from "@/data/demo-data";
import { APP_NAME, APP_NAME_BN, NAV_ITEMS } from "@/lib/constants";
import { cn } from "@/lib/utils";

const ICON_MAP: Record<string, LucideIcon> = {
  LayoutDashboard,
  ScanSearch,
  Clock,
  CreditCard,
  Scale,
  ShieldAlert,
  Building2,
};

export function NavIcon({ name, className }: { name: string; className?: string }) {
  const IconComponent = ICON_MAP[name] ?? LayoutDashboard;
  return <IconComponent className={className} />;
}

export function isNavItemActive(pathname: string, href: string): boolean {
  if (href === "/dashboard") {
    return pathname === "/dashboard";
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function getWorkerInitials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export function Sidebar() {
  const pathname = usePathname();
  const { language } = useLanguage();
  const initials = getWorkerInitials(demoWorker.name);

  return (
    <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 lg:flex lg:w-64 lg:flex-col border-r border-border-light bg-white">
      {/* Logo */}
      <div className="flex h-16 items-center gap-2.5 border-b border-border-light px-5">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-soft-mint text-primary-teal">
            <Shield className="h-5 w-5" />
          </span>
          <div className="flex flex-col">
            <span className="text-base font-bold leading-tight text-deep-navy">
              {language === "bn" ? APP_NAME_BN : APP_NAME}
            </span>
            <span className="text-[11px] font-medium text-secondary-text">
              {language === "bn" ? "শ্রমিক পোর্টাল" : "Worker Portal"}
            </span>
          </div>
        </Link>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4" aria-label="Dashboard navigation">
        {NAV_ITEMS.map((item) => {
          const active = isNavItemActive(pathname, item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors",
                active
                  ? "bg-soft-mint text-primary-teal font-semibold"
                  : "text-secondary-text hover:bg-neutral-bg hover:text-deep-navy"
              )}
            >
              <NavIcon
                name={item.icon}
                className={cn(
                  "h-4.5 w-4.5 shrink-0",
                  active ? "text-primary-teal" : "text-secondary-text"
                )}
              />
              <span className="truncate">
                {language === "bn" ? item.labelBn : item.label}
              </span>
            </Link>
          );
        })}
      </nav>

      {/* Bottom Controls & Worker Profile Mini Card */}
      <div className="border-t border-border-light p-3.5 space-y-3">
        <LanguageToggle className="w-full justify-center" />

        <div className="flex items-center gap-3 rounded-xl border border-border-light bg-neutral-bg p-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary-teal text-xs font-bold text-white">
            {initials}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-deep-navy">
              {language === "bn" ? demoWorker.nameBn : demoWorker.name}
            </p>
            <p className="truncate text-xs text-secondary-text font-mono">
              {demoWorker.employeeId}
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
