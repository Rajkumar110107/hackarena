"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { clsx } from "clsx";
import { createClient } from "@/lib/supabase/client";
import {
  Shield,
  Search,
  Bell,
  Menu,
  X,
  User,
  LogOut,
  LogIn,
} from "lucide-react";

interface NavItem {
  readonly label: string;
  readonly href: string;
}

const NAV_ITEMS: readonly NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Dashboard", href: "/dashboard" },
  { label: "Challenges", href: "/challenges" },
  { label: "Labs", href: "/labs" },
  { label: "Leaderboard", href: "/leaderboard" },
  { label: "Learn", href: "/learn" },
  { label: "Profile", href: "/profile" },
];

export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userEmail, setUserEmail] = useState<string | null>(null);

  useEffect(() => {
    const supabase = createClient();

    // Check initial auth state
    supabase.auth.getUser().then(({ data }) => {
      if (data.user) {
        setUserEmail(data.user.email || data.user.user_metadata?.username || "Operative");
      } else {
        setUserEmail(null);
      }
    });

    // Listen to auth state changes
    const { data: authListener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        setUserEmail(session.user.email || session.user.user_metadata?.username || "Operative");
      } else {
        setUserEmail(null);
      }
    });

    return () => {
      authListener.subscription.unsubscribe();
    };
  }, []);

  const handleSignOut = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    setUserEmail(null);
    router.push("/login");
    router.refresh();
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-arena-border bg-arena-bg/95 backdrop-blur supports-[backdrop-filter]:bg-arena-bg/85">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <Link
          href="/"
          className="flex items-center gap-2.5 group transition-transform active:scale-95"
          id="nav-brand-link"
        >
          <div className="w-8 h-8 rounded bg-arena-card border border-arena-border flex items-center justify-center text-arena-lime group-hover:border-arena-lime shadow-neon-lime-sm transition-all">
            <Shield className="w-4 h-4 text-arena-lime" />
          </div>
          <span className="font-mono font-bold tracking-wider text-base text-arena-text group-hover:text-arena-lime transition-colors">
            HACK<span className="text-arena-lime">ARENA</span>
          </span>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-6" id="nav-desktop-menu">
          {NAV_ITEMS.map((item) => {
            const isActive =
              (item.href === "/" && pathname === "/") ||
              (item.href !== "/" && pathname.startsWith(item.href));

            return (
              <Link
                key={item.label}
                href={item.href}
                id={`nav-link-${item.label.toLowerCase()}`}
                className={clsx(
                  "font-mono text-xs tracking-wide transition-colors relative py-1",
                  isActive
                    ? "text-arena-lime font-bold"
                    : "text-zinc-400 hover:text-arena-text"
                )}
              >
                {item.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-arena-lime rounded-full shadow-neon-lime-sm" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Section: Actions & Auth Status */}
        <div className="hidden sm:flex items-center gap-3 font-mono">
          <button
            aria-label="Search"
            className="p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-arena-card transition-colors"
          >
            <Search className="w-4 h-4" />
          </button>

          <button
            aria-label="Notifications"
            className="p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-arena-card transition-colors relative"
          >
            <Bell className="w-4 h-4" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-arena-lime rounded-full ring-2 ring-arena-bg" />
          </button>

          {userEmail ? (
            <div className="flex items-center gap-2">
              <Link
                href="/profile"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-arena-card border border-arena-border text-xs text-zinc-300 hover:border-arena-lime transition-colors"
              >
                <User className="w-3.5 h-3.5 text-arena-lime" />
                <span className="max-w-[120px] truncate">{userEmail.split("@")[0]}</span>
              </Link>

              <button
                onClick={handleSignOut}
                id="nav-btn-logout"
                title="Logout"
                className="p-2 rounded-lg text-zinc-400 hover:text-red-400 hover:bg-arena-card transition-colors"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link href="/login" id="nav-btn-login">
                <button className="px-3.5 py-1.5 rounded-lg bg-arena-card border border-arena-border text-zinc-300 hover:text-white text-xs font-bold transition-colors flex items-center gap-1.5">
                  <LogIn className="w-3.5 h-3.5 text-arena-lime" />
                  <span>LOGIN</span>
                </button>
              </Link>

              <Link href="/register" id="nav-btn-register">
                <button className="px-3.5 py-1.5 rounded-lg bg-arena-lime text-black font-mono text-xs font-bold hover:bg-arena-lime-hover shadow-neon-lime transition-all active:scale-95">
                  REGISTER
                </button>
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          id="nav-mobile-toggle-btn"
          aria-label="Toggle navigation menu"
          className="md:hidden p-2 rounded bg-arena-card border border-arena-border text-zinc-400 hover:text-white"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div
          className="md:hidden border-b border-arena-border bg-arena-surface px-4 pt-2 pb-4 space-y-1"
          id="nav-mobile-menu"
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              (item.href === "/" && pathname === "/") ||
              (item.href !== "/" && pathname.startsWith(item.href));

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                id={`nav-mobile-link-${item.label.toLowerCase()}`}
                className={clsx(
                  "flex items-center justify-between px-3 py-2.5 rounded font-mono text-xs",
                  isActive
                    ? "bg-arena-card text-arena-lime border border-arena-border font-bold"
                    : "text-zinc-400 hover:text-white hover:bg-arena-card/50"
                )}
              >
                <span>{item.label}</span>
              </Link>
            );
          })}

          <div className="pt-2 border-t border-arena-border/60">
            {userEmail ? (
              <button
                onClick={() => {
                  setMobileOpen(false);
                  handleSignOut();
                }}
                className="w-full flex items-center justify-between px-3 py-2.5 rounded font-mono text-xs text-red-400 hover:bg-arena-card/50"
              >
                <span>Logout ({userEmail.split("@")[0]})</span>
                <LogOut className="w-4 h-4" />
              </button>
            ) : (
              <div className="flex gap-2 pt-1 font-mono text-xs">
                <Link
                  href="/login"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 py-2 text-center rounded bg-arena-card border border-arena-border text-zinc-300 font-bold"
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 py-2 text-center rounded bg-arena-lime text-black font-bold"
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
