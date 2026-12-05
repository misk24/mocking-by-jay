"use client";

import { navigations } from "@/constants/constant";
import { useOverlay } from "@/hooks/useOverlay";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";

export function Header() {
  const menu = useOverlay();

  return (
    <header className="fixed right-0 z-50 p-4 sm:p-6 lg:p-8">
      <button
        onClick={menu.toggle}
        aria-expanded={menu.isOpen}
        aria-controls="site-menu"
        aria-label="Open menu"
        className="cursor-pointer rounded-md p-2.5 text-foreground backdrop-blur-sm transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-primary"
      >
        <Menu className="h-6 w-6" />
      </button>

      <AnimatePresence>
        {menu.isOpen && (
          <motion.div
            id="site-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-10 flex items-center justify-center bg-background/90 backdrop-blur-sm"
          >
            <button
              onClick={menu.close}
              aria-label="Close menu"
              autoFocus
              className="absolute top-0 right-0 cursor-pointer p-6 text-foreground transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-primary sm:p-8 lg:p-10"
            >
              <X className="h-6 w-6" />
            </button>

            <nav aria-label="Main">
              <ul className="space-y-8 text-center">
                {navigations.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={menu.close}
                      className="font-display text-5xl text-foreground uppercase transition-colors hover:text-primary focus-visible:text-primary sm:text-7xl"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
