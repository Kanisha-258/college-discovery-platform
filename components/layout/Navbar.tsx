"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { GraduationCap, GitCompare, Menu, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useCompareStore } from "@/stores/useCompareStore";
import { useUIStore } from "@/stores/useUIStore";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { useState } from "react";

/**
 * Navbar
 *
 * Sticky top navigation with:
 * - Brand logo
 * - Desktop navigation links
 * - Compare count badge (live from Zustand)
 * - Mobile hamburger menu
 */
export function Navbar() {
  const pathname = usePathname();
  const { compareList } = useCompareStore();
  const { toggleCompareDrawer } = useUIStore();
  const [mobileOpen, setMobileOpen] = useState(false);

  const compareCount = compareList.length;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

        {/* Brand */}
        <Link
          href="/colleges"
          className="flex items-center gap-2.5 font-bold text-foreground hover:opacity-80 transition-opacity"
          id="nav-brand"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <GraduationCap size={18} />
          </div>
          <span className="hidden text-gradient text-lg font-black sm:inline">
            CollegeDiscover
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
          {siteConfig.nav.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
            return (
              <Link
                key={item.href}
                href={item.href}
                id={`nav-link-${item.label.toLowerCase()}`}
                className={cn(
                  "relative px-4 py-2 text-sm font-medium rounded-lg transition-all duration-150",
                  isActive
                    ? "text-primary bg-primary/10"
                    : "text-muted-foreground hover:text-foreground hover:bg-accent"
                )}
              >
                {item.label}
                {isActive && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 w-4 rounded-full bg-primary" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-2">
          {/* Compare button with count badge */}
          <Button
            id="compare-drawer-trigger"
            variant="outline"
            size="sm"
            onClick={toggleCompareDrawer}
            className={cn(
              "relative hidden sm:flex gap-2 items-center border-border text-muted-foreground hover:text-foreground hover:border-primary/40 transition-all",
              compareCount > 0 && "border-primary/30 text-primary bg-primary/5"
            )}
            aria-label={`Compare colleges (${compareCount} selected)`}
          >
            <GitCompare size={14} />
            <span className="text-xs font-medium">Compare</span>
            {compareCount > 0 && (
              <Badge className="h-4 min-w-4 px-1 text-[10px] font-bold bg-primary text-primary-foreground">
                {compareCount}
              </Badge>
            )}
          </Button>

          {/* Mobile menu toggle */}
          <Button
            id="nav-mobile-toggle"
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </Button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-border bg-background/95 backdrop-blur-xl">
          <nav className="flex flex-col gap-1 p-4" aria-label="Mobile navigation">
            {siteConfig.nav.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors",
                    isActive
                      ? "text-primary bg-primary/10"
                      : "text-muted-foreground hover:text-foreground hover:bg-accent"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}

            {/* Mobile Compare button */}
            <button
              onClick={() => {
                setMobileOpen(false);
                toggleCompareDrawer();
              }}
              className="flex items-center gap-2 px-4 py-3 text-sm font-medium rounded-lg text-muted-foreground hover:text-foreground hover:bg-accent transition-colors text-left"
            >
              <GitCompare size={14} />
              Compare
              {compareCount > 0 && (
                <Badge className="h-4 min-w-4 px-1 text-[10px] bg-primary text-primary-foreground">
                  {compareCount}
                </Badge>
              )}
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
