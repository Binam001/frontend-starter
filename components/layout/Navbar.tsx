"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  motion,
  useScroll,
  useMotionValueEvent,
  AnimatePresence,
} from "framer-motion";
import { navLinks } from "@/constants";
import { useResponsive } from "@/hooks/useMediaQuery";
import Button from "../shared/Button";
import AudioProvider from "@/providers/AudioProvider";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);
  const pathname = usePathname();
  const { isSmallerDevice } = useResponsive();
  const { scrollY } = useScroll();

  // Lock scroll when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMenuOpen]);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    const isHomePage = pathname === "/";
    const threshold = isHomePage ? 150 : 150;

    if (latest > previous && latest > threshold && !isMenuOpen) {
      setHidden(true);
    } else {
      setHidden(false);
    }
    setScrolled(latest > 20);
  });

  return (
    <>
      <motion.nav
        variants={{
          visible: { y: 0 },
          hidden: { y: "-100%" },
        }}
        animate={hidden ? "hidden" : "visible"}
        transition={{ duration: 0.35, ease: "easeInOut" }}
        className={`fixed top-0 left-0 w-full z-210 p-x py-3 transition-colors duration-500 ${
          scrolled ? "bg-foreground/80 backdrop-blur-md" : "bg-transparent"
        }`}
      >
        <div className="flex items-center justify-between">
          {/* Left: Logo */}
          <div className="w-24 flex-1 flex justify-start">
            <Link href="/" onClick={() => setIsMenuOpen(false)}>
              <Image
                src="/temp-logo.png"
                alt="Logo"
                width={80}
                height={10}
                className={`w-full h-auto object-contain ${scrolled && "invert"}`}
                priority
              />
            </Link>
          </div>

          {/* Center: Nav Links */}
          {!isSmallerDevice && (
            <div
              className="hidden lg:flex items-center gap-8 px-4"
              onMouseLeave={() => setHoveredLink(null)}
            >
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                const isHovered = hoveredLink === link.name;

                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={`relative text-sm transition-colors duration-300 ${
                      !scrolled ? "text-foreground" : "text-background"
                    } ${isActive && "text-primary"}`}
                    onMouseEnter={() => setHoveredLink(link.name)}
                  >
                    <span className="relative z-10">{link.name}</span>

                    {/* Animated Underline */}
                    {(isHovered || (isActive && !hoveredLink)) && (
                      <motion.div
                        layoutId="nav-underline"
                        className={`absolute bottom-0 left-0 right-0 h-0.5 bg-primary`}
                        initial={false}
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 30,
                        }}
                      />
                    )}
                  </Link>
                );
              })}
            </div>
          )}

          {/* Right: Contact Us Button / Hamburger */}
          <div className="flex-1 flex justify-end items-center">
            <div className="flex items-center gap-4">
              <AudioProvider
                className={`bg-transparent! border-none! ${!scrolled ? "" : "text-background"}`}
              />
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                aria-label="Toggle Menu"
                className={`lg:hidden flex flex-col gap-1.5 z-50 p-2 relative`}
              >
                <motion.span
                  animate={
                    isMenuOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }
                  }
                  className={`block w-6 h-0.5 ${
                    !scrolled ? "bg-foreground" : "bg-background"
                  }`}
                />
                <motion.span
                  animate={isMenuOpen ? { opacity: 0 } : { opacity: 1 }}
                  className={`block w-6 h-0.5 ${
                    !scrolled ? "bg-foreground" : "bg-background"
                  }`}
                />
                <motion.span
                  animate={
                    isMenuOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }
                  }
                  className={`block w-6 h-0.5 ${
                    !scrolled ? "bg-foreground" : "bg-background"
                  }`}
                />
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-200 bg-background flex flex-col p-4 lg:hidden"
          >
            <div className="flex flex-col gap-4 w-full pt-16">
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + index * 0.1 }}
                  className="w-full"
                >
                  <Link
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className={`block text-2xl tracking-widest px-4 py-2 transition-colors ${
                      pathname === link.href
                        ? "bg-primary text-background"
                        : "text-foreground hover:bg-primary/40 hover:text-foreground/40"
                    }`}
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
