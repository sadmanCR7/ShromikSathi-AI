"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  CreditCard,
  LayoutDashboard,
  Menu,
  MoreHorizontal,
  ScanSearch,
  Shield,
  X,
} from "lucide-react";
import { useLanguage } from "@/components/layout/LanguageProvider";
import {
  getWorkerInitials,
  isNavItemActive,
  NavIcon,
} from "@/components/layout/Sidebar";
import { LanguageToggle } from "@/components/shared/LanguageToggle";
import { demoWorker } from "@/data/demo-data";
import { APP_NAME, APP_NAME_BN, NAV_ITEMS } from "@/lib/constants";
import { cn } from "@/lib/utils";

const PRIMARY_BOTTOM_HREFS = new Set([
  "/dashboard",
  "/wage-check",
  "/financial-passport",
]);

export function MobileNav() {
  const pathname = usePathname();
  const { language } = useLanguage();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [moreSheetOpen, setMoreSheetOpen] = useState(false);

  const initials = getWorkerInitials(demoWorker.name);
  const remainingItems = NAV_ITEMS.filter(
    (item) => !PRIMARY_BOTTOM_HREFS.has(item.href)
  );
  const isMoreActive = remainingItems.some((item) =>
    isNavItemActive(pathname, item.href)
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDrawerOpen(false);
        setMoreSheetOpen(false);
      }
    };

    if (drawerOpen || moreSheetOpen) {
      document.addEventListener("keydown", handleKeyDown);
    }
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [drawerOpen, moreSheetOpen]);

  const closeAll = () => {
    setDrawerOpen(false);
    setMoreSheetOpen(false);
  };

  return (
    <>
      {/* Mobile Top Header */}
      <header className="sticky top-0 z-40 flex h-14 items-center justify-between border-b border-border-light bg-white px-4 lg:hidden">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label="Open navigation drawer"
            aria-expanded={drawerOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border-light bg-white text-deep-navy transition-colors hover:bg-neutral-bg cursor-pointer"
          >
            <Menu className="h-5 w-5" />
          </button>
          <Link href="/" className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-soft-mint text-primary-teal">
              <Shield className="h-4 w-4" />
            </span>
            <span className="text-base font-bold tracking-tight text-deep-navy">
              {language === "bn" ? APP_NAME_BN : APP_NAME}
            </span>
          </Link>
        </div>

        <LanguageToggle className="px-2.5 py-1" />
      </header>

      {/* Slide-out Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true">
          <div
            className="fixed inset-0 bg-deep-navy/40 backdrop-blur-[1px]"
            onClick={() => setDrawerOpen(false)}
          />
          <div className="fixed inset-y-0 left-0 flex w-72 max-w-[85vw] flex-col bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-border-light px-4 py-3.5">
              <Link href="/" onClick={closeAll} className="flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-soft-mint text-primary-teal">
                  <Shield className="h-4 w-4" />
                </span>
                <span className="text-base font-bold text-deep-navy">
                  {language === "bn" ? APP_NAME_BN : APP_NAME}
                </span>
              </Link>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close navigation drawer"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-secondary-text hover:bg-neutral-bg hover:text-deep-navy cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4" aria-label="Mobile dashboard navigation">
              {NAV_ITEMS.map((item) => {
                const active = isNavItemActive(pathname, item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={closeAll}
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

            <div className="border-t border-border-light p-3.5">
              <div className="flex items-center gap-3 rounded-xl border border-border-light bg-neutral-bg p-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary-teal text-xs font-bold text-white">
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
          </div>
        </div>
      )}

      {/* "More" Bottom Sheet */}
      {moreSheetOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true">
          <div
            className="fixed inset-0 bg-deep-navy/40 backdrop-blur-[1px]"
            onClick={() => setMoreSheetOpen(false)}
          />
          <div className="fixed inset-x-0 bottom-0 rounded-t-2xl border-t border-border-light bg-white p-4 pb-6 shadow-2xl">
            <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-border-light" />
            <div className="mb-3 flex items-center justify-between px-1">
              <h2 className="text-sm font-semibold text-deep-navy">
                {language === "bn" ? "আরও মডিউল" : "More Modules"}
              </h2>
              <button
                type="button"
                onClick={() => setMoreSheetOpen(false)}
                aria-label="Close more menu"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-secondary-text hover:bg-neutral-bg hover:text-deep-navy cursor-pointer"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {remainingItems.map((item) => {
                const active = isNavItemActive(pathname, item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={closeAll}
                    className={cn(
                      "flex items-center gap-2.5 rounded-xl border p-3 text-sm font-medium transition-colors",
                      active
                        ? "border-primary-teal/30 bg-soft-mint text-primary-teal font-semibold"
                        : "border-border-light bg-neutral-bg text-primary-text hover:bg-soft-mint/60"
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
            </div>
          </div>
        </div>
      )}

      {/* Mobile Bottom Fixed Navigation */}
      <nav
        aria-label="Mobile bottom navigation"
        className="fixed bottom-0 inset-x-0 z-40 grid grid-cols-4 border-t border-border-light bg-white/95 backdrop-blur-sm lg:hidden"
      >
        <Link
          href="/dashboard"
          onClick={closeAll}
          className={cn(
            "flex flex-col items-center justify-center gap-1 py-2 text-[11px] font-medium transition-colors",
            isNavItemActive(pathname, "/dashboard")
              ? "text-primary-teal font-semibold"
              : "text-secondary-text hover:text-deep-navy"
          )}
        >
          <LayoutDashboard className="h-5 w-5" />
          <span>{language === "bn" ? "ড্যাশবোর্ড" : "Dashboard"}</span>
        </Link>

        <Link
          href="/wage-check"
          onClick={closeAll}
          className={cn(
            "flex flex-col items-center justify-center gap-1 py-2 text-[11px] font-medium transition-colors",
            isNavItemActive(pathname, "/wage-check")
              ? "text-primary-teal font-semibold"
              : "text-secondary-text hover:text-deep-navy"
          )}
        >
          <ScanSearch className="h-5 w-5" />
          <span>{language === "bn" ? "মজুরি যাচাই" : "Wage Check"}</span>
        </Link>

        <Link
          href="/financial-passport"
          onClick={closeAll}
          className={cn(
            "flex flex-col items-center justify-center gap-1 py-2 text-[11px] font-medium transition-colors",
            isNavItemActive(pathname, "/financial-passport")
              ? "text-primary-teal font-semibold"
              : "text-secondary-text hover:text-deep-navy"
          )}
        >
          <CreditCard className="h-5 w-5" />
          <span>{language === "bn" ? "পাসপোর্ট" : "Passport"}</span>
        </Link>

        <button
          type="button"
          onClick={() => setMoreSheetOpen((prev) => !prev)}
          aria-expanded={moreSheetOpen}
          className={cn(
            "flex flex-col items-center justify-center gap-1 py-2 text-[11px] font-medium transition-colors cursor-pointer",
            isMoreActive || moreSheetOpen
              ? "text-primary-teal font-semibold"
              : "text-secondary-text hover:text-deep-navy"
          )}
        >
          <MoreHorizontal className="h-5 w-5" />
          <span>{language === "bn" ? "আরও" : "More"}</span>
        </button>
      </nav>
    </>
  );
}

export default MobileNav;
