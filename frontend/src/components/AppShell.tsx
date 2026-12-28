"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Sprout,
  FlaskConical,
  History,
  FileText,
  Settings,
  Search,
  Bell,
  Menu,
  X,
  User,
  ArrowUpRight,
  Grid2x2,
} from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { useApp } from "@/context/AppContext";

const NAV_ITEMS = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/recommend", label: "Crop Recommendation", icon: Sprout },
  { href: "/crops", label: "Crop Guide & Sensors", icon: Grid2x2 },
  { href: "/soil-analysis", label: "Soil Analysis", icon: FlaskConical },
  { href: "/history", label: "Recommendation History", icon: History },
  { href: "/reports", label: "Reports", icon: FileText },
  { href: "/settings", label: "Settings", icon: Settings },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { health, modelInfo, history, searchQuery, setSearchQuery } = useApp();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  const isOnline = health?.status === "ok" && health?.model_loaded;

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pathname !== "/history") {
      router.push("/history");
    }
  };

  return (
    <div className="min-h-screen bg-[#F6F7F1] text-[#0F1F0D] flex">
      {/* Mobile backdrop */}
      {sidebarOpen && (
        <div
          className="no-print fixed inset-0 z-40 bg-black/40 backdrop-blur-[1px] lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Rich Dark Organic Green Sidebar (Agrezen Theme) */}
      <aside
        className={`no-print fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-[#1f3d19] bg-[#0F260C] text-white transition-transform duration-200 ease-out lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-white/10 px-5">
          <Link href="/" onClick={() => setSidebarOpen(false)}>
            <BrandLogo dark />
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="rounded-lg p-1.5 text-white/70 hover:bg-white/10 lg:hidden"
            aria-label="Close navigation menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-1.5 overflow-y-auto px-3 py-5">
          <p className="px-3 pb-2 text-[10px] font-semibold uppercase tracking-widest text-[#9cb591]">
            Workspace
          </p>
          {NAV_ITEMS.map((item) => {
            const active =
              pathname === item.href ||
              (item.href === "/recommend" && pathname === "/results");
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={`group flex items-center gap-3 rounded-full px-4 py-2.5 text-sm font-medium transition-all ${
                  active
                    ? "bg-[#9FE03A] text-[#0F260C] font-semibold shadow-sm"
                    : "text-white/80 hover:bg-white/10 hover:text-white"
                }`}
              >
                <Icon
                  className={`h-4.5 w-4.5 shrink-0 ${
                    active
                      ? "text-[#0F260C]"
                      : "text-[#9FE03A]/85 group-hover:text-[#9FE03A]"
                  }`}
                />
                <span className="truncate">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Model status card at sidebar bottom */}
        <div className="border-t border-white/10 p-4">
          <div className="rounded-2xl border border-white/10 bg-[#173613] p-3.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-medium text-[#b8cca9]">
                Backend ML Engine
              </span>
              <span
                className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                  isOnline
                    ? "bg-[#9FE03A]/20 text-[#9FE03A]"
                    : "bg-amber-400/20 text-amber-300"
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    isOnline ? "bg-[#9FE03A]" : "bg-amber-400"
                  }`}
                />
                {isOnline ? "Connected" : "Offline"}
              </span>
            </div>
            <p className="mt-1.5 text-xs font-semibold text-white truncate">
              {modelInfo ? modelInfo.model_name : "Model status unavailable"}
            </p>
            <p className="mt-0.5 text-[11px] text-[#9cb591]">
              {modelInfo
                ? `${modelInfo.num_classes} crop classes loaded`
                : "Start FastAPI server to predict"}
            </p>
          </div>
          <Link
            href="/"
            className="mt-3 flex items-center justify-between rounded-full px-3 py-1.5 text-xs font-medium text-[#b8cca9] hover:bg-white/10 hover:text-[#9FE03A] transition-colors"
          >
            <span>Back to Home</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col lg:pl-64">
        {/* Topbar */}
        <header className="no-print sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-[#dce2d0] bg-white/95 px-4 backdrop-blur-md sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 min-w-0 flex-1">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="rounded-lg p-2 text-[#0F260C] hover:bg-[#ecefe4] lg:hidden"
              aria-label="Open navigation menu"
            >
              <Menu className="h-5 w-5" />
            </button>

            <form
              onSubmit={handleSearchSubmit}
              className="relative hidden sm:flex w-full max-w-sm items-center"
            >
              <Search className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#5E6A5A]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search saved recommendations..."
                className="w-full rounded-full border border-[#dce2d0] bg-[#f6f7f1] py-2 pl-10 pr-4 text-sm text-[#0F1F0D] placeholder:text-[#6e7a69] focus:border-[#5E9E26] focus:bg-white focus:outline-none transition-colors"
              />
            </form>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <div className="relative">
              <button
                type="button"
                onClick={() => setNotifOpen((prev) => !prev)}
                className="relative flex h-9 w-9 items-center justify-center rounded-full border border-[#dce2d0] bg-white text-[#0F260C] hover:bg-[#ecefe4] transition-colors"
                aria-label="Notifications"
              >
                <Bell className="h-4.5 w-4.5" />
                {history.length > 0 && (
                  <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#8DC63F]" />
                )}
              </button>
              {notifOpen && (
                <div className="absolute right-0 mt-2 w-72 rounded-2xl border border-[#dce2d0] bg-white p-3 shadow-xl z-40">
                  <div className="flex items-center justify-between border-b border-[#ecefe4] pb-2 mb-2">
                    <span className="text-xs font-semibold text-[#0F1F0D]">
                      Activity
                    </span>
                    <button
                      type="button"
                      onClick={() => setNotifOpen(false)}
                      className="text-[11px] text-[#5E6A5A] hover:text-[#0F1F0D]"
                    >
                      Close
                    </button>
                  </div>
                  {history.length === 0 ? (
                    <p className="py-3 text-center text-xs text-[#5E6A5A]">
                      No saved predictions yet.
                    </p>
                  ) : (
                    <div className="space-y-2 max-h-56 overflow-y-auto">
                      {history.slice(0, 4).map((item) => (
                        <div
                          key={item.id}
                          className="rounded-xl bg-[#f6f7f1] px-3 py-2 text-xs"
                        >
                          <p className="font-semibold text-[#0F1F0D] capitalize">
                            Recommended: {item.recommended_crop}
                          </p>
                          <p className="text-[11px] text-[#5E6A5A]">
                            {new Date(item.predicted_at).toLocaleString()}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="flex items-center gap-2.5 rounded-full border border-[#dce2d0] bg-[#f6f7f1] py-1 pl-1 pr-3.5">
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#0F260C] text-[#9FE03A]">
                <User className="h-3.5 w-3.5" />
              </div>
              <div className="hidden sm:block leading-tight">
                <p className="text-xs font-semibold text-[#0F1F0D]">Grower</p>
                <p className="text-[10px] text-[#5E6A5A]">Organic Workspace</p>
              </div>
            </div>
          </div>
        </header>

        {/* Page Body */}
        <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          {children}
        </main>
      </div>
    </div>
  );
}
