"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Sun, Moon, Menu, X } from "lucide-react";
import { motion, MotionConfig } from "motion/react";
import { profile } from "@/data/profile";
import { Resume } from "./Links";

const links = ["Home", "Projects", "Skills", "Contact"];

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("Home");
  useEffect(() => {
    function update() {
      const atEnd =
        window.scrollY + innerHeight >=
        document.documentElement.scrollHeight - 2;
      setActive(
        path !== "/"
          ? "Projects"
          : atEnd
            ? "Contact"
            : links
                .filter(
                  (l) =>
                    (document
                      .getElementById(l.toLowerCase())
                      ?.getBoundingClientRect().top ?? Infinity) <= 140,
                )
                .pop() || "Home",
      );
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [path]);
  function toggle() {
    const root = document.documentElement;
    root.dataset.theme = root.dataset.theme === "light" ? "dark" : "light";
    try {
      localStorage.setItem("theme", root.dataset.theme);
    } catch {}
  }
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          setOpen(false);
          document.getElementById("menu")?.focus();
        }
      }}
    >
      <div className="wrap flex items-center gap-5">
        <Link
          className="brand mr-auto"
          href="/#home"
          onClick={() => setOpen(false)}
        >
          <span aria-hidden="true" />
          {profile.name}
        </Link>
        <MotionConfig reducedMotion="user">
          <nav id="navigation" className={open ? "open" : ""}>
            {links.map((l) => (
              <Link
                key={l}
                href={"/#" + l.toLowerCase()}
                aria-current={active === l ? "location" : undefined}
                onClick={() => setOpen(false)}
              >
                {l}
                {active === l && (
                  <motion.span
                    layoutId="marker"
                    transition={{ duration: 0.23 }}
                  />
                )}
              </Link>
            ))}
          </nav>
        </MotionConfig>
        <button aria-label="Toggle color theme" onClick={toggle}>
          <Sun size={20} />
          <Moon size={20} />
        </button>
        <Resume nav />
        <button
          id="menu"
          aria-label="Menu"
          aria-controls="navigation"
          aria-expanded={open}
          onClick={() => {
            setOpen(!open);
            if (!open)
              requestAnimationFrame(() =>
                document.querySelector<HTMLAnchorElement>("nav a")?.focus(),
              );
          }}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
