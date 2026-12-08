import React from "react";
import Image from "next/image";
import Link from "next/link";
import { navLinks } from "@/constants";
import { SparklesCore } from "../shared/Sparkles";

const footerGroups = [
  { title: "Platform", links: ["Home", "Products"] },
  { title: "Company", links: ["About", "Contact"] },
  { title: "Resources", links: ["Blog"] },
];

const Footer = () => {
  return (
    <footer className="lg:h-[50vh]">
      <div className="p-x pt-8 lg:pt-16 pb-8 h-full flex flex-col justify-between">
        <div className="grid md:grid-cols-[1fr_auto] gap-12 md:gap-16">
          <div className="max-w-sm">
            <Link href="/" aria-label="Home" className="inline-flex">
              <Image
                src="/temp-logo.png"
                alt="Logo"
                width={100}
                height={32}
                className="h-8 w-auto object-contain"
              />
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-6 text-foreground/70">
              We&apos;re growing your business with thoughtful digital
              experiences.
            </p>
          </div>

          <nav className="grid grid-cols-2 md:grid-cols-3 gap-x-8 md:gap-x-12 gap-y-8 lg:gap-x-16">
            {footerGroups.map((group) => (
              <div key={group.title}>
                <h2 className="mb-4 text-sm font-semibold">{group.title}</h2>
                <ul className="flex flex-col gap-3">
                  {navLinks
                    .filter((link) => group.links.includes(link.name))
                    .map((link) => (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          className="text-sm text-foreground/70 transition-colors hover:text-primary"
                        >
                          {link.name}
                        </Link>
                      </li>
                    ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="w-full flex flex-col md:flex-row items-center justify-between gap-4 border-t border-foreground/20 pt-6 mt-6">
          <span className="text-xs xl:text-[0.9vw] font-medium tracking-wide text-center sm:text-left select-none">
            Copyright © {new Date().getFullYear()} Eternal. All Rights Reserved.
          </span>

          <div className="flex flex-col md:flex-row items-center gap-2">
            <p className="text-xs xl:text-[0.9vw]">Designed & Developed by</p>
            <Link
              target="_blank"
              rel="noopener noreferrer"
              href="https://www.webxnepal.com"
            >
              <div className="relative w-[12vw] md:w-[6vw] xl:w-[3vw]">
                <Image
                  src={"/webx-black-logo.webp"}
                  alt="WebX Logo"
                  width={200}
                  height={100}
                  className="w-full h-auto md:mb-1"
                />
                <div
                  className="absolute -bottom-full left-1/2 -translate-x-1/2 w-full h-full z-40 border-none outline-none"
                  style={{ border: "none", outline: "none" }}
                >
                  {/* Gradients */}
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 bg-linear-to-r from-transparent via-foreground to-transparent h-px w-[120%]" />
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 bg-linear-to-r from-transparent via-foreground to-transparent h-px w-[120%]" />
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 bg-linear-to-r from-transparent via-foreground to-transparent h-px w-[120%]" />
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 bg-linear-to-r from-transparent via-foreground to-transparent h-px w-[120%]" />

                  {/* Core component */}
                  <SparklesCore
                    background="transparent"
                    minSize={0.4}
                    maxSize={1}
                    particleDensity={1200}
                    className="w-full h-full"
                    particleColor={"var(--forground)"}
                  />
                </div>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
