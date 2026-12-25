"use client";
import { usePathname } from "next/navigation";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";
export function Navigation() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const links = [
    { href: "/#experience", label: "Experience" },
    { href: "/#products", label: "Selected work" },
    { href: "/Lakshman-Chelliah-Resume.pdf", label: "Résumé" },
  ];
  return (
    <header className="navigation">
      <a className="wordmark" href="/" aria-label="Lakshman Chelliah home">
        lc<span>.</span>
      </a>
      <nav aria-label="Main navigation" className="desktop-nav">
        {links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            aria-current={pathname === l.href ? "page" : undefined}
          >
            {l.label}
          </a>
        ))}
      </nav>
      <a className="nav-contact" href="/#contact">
        Let’s connect <ArrowUpRight size={15} />
      </a>
      <Dialog.Root open={open} onOpenChange={setOpen}>
        <Dialog.Trigger className="menu-toggle" aria-label="Open navigation">
          <Menu size={22} />
        </Dialog.Trigger>
        <Dialog.Portal>
          <Dialog.Overlay className="dialog-overlay" />
          <Dialog.Content className="mobile-menu">
            <Dialog.Title>Explore</Dialog.Title>
            <Dialog.Description>
              Résumé, work, and ways to get in touch.
            </Dialog.Description>
            {links.map((l) => (
              <a onClick={() => setOpen(false)} key={l.href} href={l.href}>
                {l.label}
                <ArrowUpRight />
              </a>
            ))}
            <a href="/#contact" onClick={() => setOpen(false)}>
              Contact
              <ArrowUpRight />
            </a>
            <Dialog.Close
              className="icon-button menu-close"
              aria-label="Close navigation"
            >
              <X />
            </Dialog.Close>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </header>
  );
}
