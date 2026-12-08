"use client";

import React from "react";
import Link from "next/link";

import { Icon } from "@iconify/react";

interface ButtonProps {
  label: string;
  hoverLabel?: string;
  className?: string;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  variant?: "solid" | "outline" | "white";
  href?: string;
  icon?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
}

const Button = ({
  label,
  hoverLabel = label,
  className,
  onClick,
  variant = "solid",
  href,
  icon,
  type = "button",
  disabled = false,
}: ButtonProps) => {
  const baseStyles =
    "w-fit px-8 py-2.5 transition-all duration-500 text-sm md:text-base inline-flex items-center justify-center gap-2 group";

  const variantStyles =
    variant === "solid"
      ? "bg-primary text-white hover:bg-primary/90 border-2 border-primary"
      : variant === "outline"
        ? "bg-transparent text-primary border-2 border-primary hover:bg-primary hover:text-white"
        : "bg-white text-gray-900 shadow-sm hover:shadow-md border-2 border-white";

  const combinedClassName = `${baseStyles} ${variantStyles} ${className || ""}`;

  const content = (
    <>
      <span className="relative inline-block h-[1.2em] overflow-hidden align-middle leading-[1.2]">
        <span className="flex flex-col transition-transform duration-300 ease-out group-hover:-translate-y-1/2">
          <span className="block h-[1.2em] whitespace-nowrap">{label}</span>
          <span className="block h-[1.2em] whitespace-nowrap" aria-hidden="true">
            {hoverLabel}
          </span>
        </span>
      </span>
      {icon && (
        <Icon
          icon={icon}
          className="size-4 group-hover:translate-x-1 transition-transform"
        />
      )}
    </>
  );

  if (href) {
    return (
      <Link href={href} className={combinedClassName} aria-label={label}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      aria-label={label}
      className={combinedClassName}
      disabled={disabled}
    >
      {content}
    </button>
  );
};

export default Button;
