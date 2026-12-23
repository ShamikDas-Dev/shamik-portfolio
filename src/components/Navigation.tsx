"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { clsx } from "clsx";
import { site } from "@/lib/site";

function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function Navigation() {
  const pathname = usePathname();
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);
  const [clock, setClock] = useState("");

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      setClock(
        now.toLocaleTimeString("en-IN", {
          hour: "numeric",
          minute: "2-digit",
          hour12: true,
          timeZone: "Asia/Kolkata",
        }),
      );
    };
    tick();
    const id = window.setInterval(tick, 30_000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Keep theme-dependent UI stable until mount to avoid hydration mismatches.
  const isDark = mounted && (resolvedTheme ?? theme) === "dark";

  const goHomeSection = (id: string) => {
    setOpen(false);
    if (pathname === "/") {
      scrollToId(id);
      return;
    }
    window.location.href = `/#${id}`;
  };

  const themeToggle = (
    <button
      type="button"
      className="theme-toggle"
      aria-label={isDark ? "Switch to day mode" : "Switch to dark mode"}
      suppressHydrationWarning
      onClick={() => setTheme(isDark ? "light" : "dark")}
    >
      <span className="theme-track" suppressHydrationWarning>
        {isDark ? "🌙" : "☀️"}
      </span>
      <span className="theme-label" suppressHydrationWarning>
        {isDark ? "Night" : "Day"}
      </span>
    </button>
  );

  const links = (
    <>
      <li>
        <button type="button" className="nav-link" onClick={() => goHomeSection("work")}>
          Work
        </button>
      </li>
      <li>
        <Link className="nav-link" href="/about" onClick={() => setOpen(false)}>
          About
        </Link>
      </li>
      <li>
        <button type="button" className="nav-link" onClick={() => goHomeSection("contact")}>
          Contact
        </button>
      </li>
      <li>
        <a
          className="nav-link nav-resume"
          href={site.resume}
          target="_blank"
          rel="noopener noreferrer"
        >
          Resume ↗
        </a>
      </li>
      <li>{themeToggle}</li>
    </>
  );

  return (
    <>
      <header className="nav-header" role="banner">
        <nav className="nav" aria-label="Main navigation">
          <Link className="nav-logo" href="/" aria-label="Home" onClick={() => setOpen(false)}>
            {site.shortName}&apos;s portfolio
          </Link>

          <div className="nav-clock" aria-hidden={!clock}>
            {clock ? (
              <>
                <span>{clock}</span>
                <span className="nav-clock-sep">·</span>
                <span>Kolkata</span>
              </>
            ) : null}
          </div>

          <ul className="nav-links nav-links-desktop" role="list">
            {links}
          </ul>

          <button
            type="button"
            className={clsx("menu-toggle", open && "menu-open")}
            aria-label="Toggle navigation menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="hamburger" aria-hidden="true" />
          </button>
        </nav>
      </header>

      <div
        className={clsx("mobile-menu-layer", open && "mobile-menu-open")}
        aria-hidden={!open}
      >
        <button
          type="button"
          className="mobile-menu-backdrop"
          aria-label="Close menu"
          tabIndex={open ? 0 : -1}
          onClick={() => setOpen(false)}
        />
        <ul className="nav-links nav-links-mobile" role="list">
          {links}
        </ul>
      </div>
    </>
  );
}
