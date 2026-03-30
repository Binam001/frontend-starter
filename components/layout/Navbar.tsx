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
  const whiteNavPages = [
    "/contact",
    "/product",
    "/review",
    "/blog",
    "/about",
    "/",
  ];
  const isWhiteNav = whiteNavPages.includes(pathname) && !isMenuOpen;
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
        className={`fixed top-0 left-0 w-full z-210 py-3 px-4 md:px-8 lg:px-16 xl:px-24 transition-colors duration-500 ${
          scrolled || isMenuOpen
            ? "bg-white/80 backdrop-blur-md"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Left: Logo */}
          <div className="w-24 flex-1 flex justify-start">
            <Link href="/" onClick={() => setIsMenuOpen(false)}>
              <Image
                src={
                  isWhiteNav && !scrolled ? "/temp-logo.png" : "/temp-logo.png"
                }
                // src={"/green-logo.png"}
                alt="Prakriti Cosmetics Logo"
                width={80}
                height={10}
                className="w-full h-auto object-contain"
                priority
              />
            </Link>
          </div>

          {/* Center: Nav Links */}
          {!isSmallerDevice && (
            <div
              className="hidden lg:flex items-center gap-12 px-4"
              onMouseLeave={() => setHoveredLink(null)}
            >
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                const isHovered = hoveredLink === link.name;

                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={`relative text-sm uppercase tracking-[0.2em] font-bold transition-colors duration-300 py-1 ${
                      isWhiteNav && !scrolled ? "text-white" : "text-gray-900"
                    }`}
                    onMouseEnter={() => setHoveredLink(link.name)}
                  >
                    <span className="relative z-10">{link.name}</span>

                    {/* Animated Underline */}
                    {(isHovered || (isActive && !hoveredLink)) && (
                      <motion.div
                        layoutId="nav-underline"
                        className={`absolute bottom-0 left-0 right-0 h-0.5 ${
                          isWhiteNav && !scrolled ? "bg-white" : "bg-primary"
                        }`}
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
            {!isSmallerDevice ? (
              <div className="flex items-center gap-4">
                <Link href="/contact" className="hidden lg:block">
                  <Button
                    label="Contact Us"
                    variant={isWhiteNav && !scrolled ? "white" : "solid"}
                    className="text-sm! px-4! uppercase tracking-widest"
                  />
                </Link>
                <AudioProvider
                  className={`hidden lg:flex ${isWhiteNav && !scrolled ? "bg-transparent!" : "bg-transparent! border-primary!"}`}
                  imgClassName={`${isWhiteNav && !scrolled ? "invert" : ""}`}
                />
              </div>
            ) : (
              <div className="flex items-center gap-4">
                <AudioProvider
                  className={`bg-transparent! border-none! ${isWhiteNav && !scrolled ? "" : ""}`}
                  imgClassName={`${isWhiteNav && !scrolled ? "invert" : ""}`}
                />
                <button
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                  aria-label="Toggle Menu"
                  className={`flex flex-col gap-1.5 z-50 p-2 relative ${
                    isWhiteNav && !scrolled ? "text-white" : "text-primary"
                  }`}
                >
                  <motion.span
                    animate={
                      isMenuOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }
                    }
                    className={`block w-6 h-0.5 ${
                      isWhiteNav && !scrolled ? "bg-white" : "bg-primary"
                    }`}
                  />
                  <motion.span
                    animate={isMenuOpen ? { opacity: 0 } : { opacity: 1 }}
                    className={`block w-6 h-0.5 ${
                      isWhiteNav && !scrolled ? "bg-white" : "bg-primary"
                    }`}
                  />
                  <motion.span
                    animate={
                      isMenuOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }
                    }
                    className={`block w-6 h-0.5 ${
                      isWhiteNav && !scrolled ? "bg-white" : "bg-primary"
                    }`}
                  />
                </button>
              </div>
            )}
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
            className="fixed inset-0 z-200 bg-white flex flex-col items-center justify-center p-8 lg:hidden"
          >
            <div className="flex flex-col items-center gap-8 w-full max-w-xs">
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + index * 0.1 }}
                  className="w-full text-center"
                >
                  <Link
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className={`block text-3xl font-bold uppercase tracking-widest py-2 transition-colors ${
                      pathname === link.href
                        ? "text-primary"
                        : "text-gray-900 hover:text-primary"
                    }`}
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + navLinks.length * 0.1 }}
                className="w-full"
              >
                <Link
                  href="/contact"
                  className="w-full"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <Button
                    label="Contact Us"
                    variant="solid"
                    className="w-full text-lg uppercase py-4 tracking-widest"
                  />
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
