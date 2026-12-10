"use client";

import { clsx } from "clsx";
import Link from "next/link";
import { useTheme } from "next-themes";
import { useEffect, useRef, useState } from "react";
import { ROUTES } from "@/config/routes";
import { NAV_LINKS } from "../content";
import { useMounted, useScrolled } from "../hooks";
import { BrandMark } from "./brand-mark";
import { MenuIcon, MoonIcon, SunIcon } from "./icons";

export function LandingHeader() {
  const scrolled = useScrolled();
  const mounted = useMounted();
  const { resolvedTheme, setTheme } = useTheme();
  const isDark = !mounted || resolvedTheme !== "light";

  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    document.body.classList.add("pd-menu-open");

    function onPointerDown(event: MouseEvent) {
      const target = event.target as Node;
      if (menuRef.current?.contains(target) || menuButtonRef.current?.contains(target)) return;
      setMenuOpen(false);
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setMenuOpen(false);
      menuButtonRef.current?.focus();
    }
    document.addEventListener("click", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.classList.remove("pd-menu-open");
      document.removeEventListener("click", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={clsx("site-header", scrolled && "scrolled")} id="siteHeader">
      <div className="wrap head-inner">
        <a className="brand" href="#top" aria-label="PrepDost home">
          <BrandMark />
        </a>
        <nav className="nav" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <button
            className="icon-btn theme-toggle"
            type="button"
            aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
            onClick={() => setTheme(isDark ? "light" : "dark")}
          >
            <SunIcon className="i-sun" />
            <MoonIcon className="i-moon" />
          </button>
          <Link className="login" href={ROUTES.login}>
            Log in
          </Link>
          <Link className="btn btn-sm" href={ROUTES.signup}>
            Get started
          </Link>
          <button
            ref={menuButtonRef}
            className="icon-btn menu-btn"
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobileNav"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <MenuIcon />
          </button>
        </div>
      </div>
      <div className="wrap">
        <div
          ref={menuRef}
          className={clsx("menu-panel", menuOpen && "open")}
          id="mobileNav"
          aria-hidden={!menuOpen}
        >
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} onClick={closeMenu}>
              {link.label}
            </a>
          ))}
          <div className="menu-foot">
            <Link className="login" href={ROUTES.login} onClick={closeMenu}>
              Log in
            </Link>
            <Link className="btn btn-sm" href={ROUTES.signup} onClick={closeMenu}>
              Get started
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
