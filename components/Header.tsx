"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

const Header = () => {
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    const onPointer = (event: PointerEvent) => {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  return (
    <header
      ref={header}
      className={`sticky top-0 z-20 ${open ? "bg-background" : "bg-background/75 backdrop-blur-lg"} md:bg-background/75 md:backdrop-blur-lg`}
    >
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <a href="#top" onClick={() => setOpen(false)} className="py-2.5 font-medium whitespace-nowrap">
          Rudra Gaur
        </a>

        <nav aria-label="Main" className="hidden gap-8 text-muted-foreground md:flex">
          {links.map(({ href, label }) => (
            <a key={href} href={href} className="py-2.5 transition-colors hover:text-foreground">
              {label}
            </a>
          ))}
        </nav>

        <button
          ref={button}
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
          className="-mr-2.5 flex size-11 cursor-pointer items-center justify-center md:hidden"
        >
          {open ? <X aria-hidden /> : <Menu aria-hidden />}
        </button>
      </div>

      <nav
        id="mobile-menu"
        aria-label="Mobile"
        hidden={!open}
        className="absolute inset-x-0 top-full max-h-[calc(100svh-4rem)] overflow-y-auto border-b bg-background md:hidden"
      >
        <ul className="wrap pt-2 pb-6 short:grid short:grid-cols-2">
          {links.map(({ href, label }) => (
            <li key={href}>
              <a href={href} onClick={() => setOpen(false)} className="block py-3 text-2xl tracking-[-0.02em]">
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
};

export default Header;
