import React from "react";

type HeadingSize = "sm" | "md" | "lg";
type HeadingAlign = "left" | "center";

export type HeadingProps = {
  title: string;
  titleTextColor?: string;
  italicTitle?: string;
  titleInSameLine?: boolean;
  desc?: string;
  descTextcolor?: string;
  descClassName?: string;
  size?: HeadingSize;
  align?: HeadingAlign;
  descPosition?: "right" | "bottom";
  className?: string;
};

const sizeClasses: Record<HeadingSize, { heading: string; desc: string }> = {
  sm: {
    heading: "text-2xl md:text-3xl lg:text-4xl",
    desc: "mt-3 max-w-xl text-xs md:text-sm",
  },
  md: {
    heading: "text-3xl md:text-5xl lg:text-6xl",
    desc: "mt-4 max-w-2xl text-sm md:text-base",
  },
  lg: {
    heading: "text-4xl md:text-7xl lg:text-[5.5rem]",
    desc: "mt-6 max-w-2xl text-sm md:text-base",
  },
};

const alignClasses: Record<HeadingAlign, string> = {
  center: "items-center text-center",
  left: "items-start text-left",
};

const Heading = ({
  title,
  titleTextColor = "text-primary",
  italicTitle,
  titleInSameLine = false,
  desc,
  descTextcolor = "text-foreground/70",
  descClassName = "",
  size = "md",
  align = "center",
  descPosition,
  className = "",
}: HeadingProps) => {
  const currentSize = sizeClasses[size];
  const isRightContent =
    Boolean(desc) && align === "left" && descPosition !== "bottom";
  const fullTitle = `${title}${italicTitle ? ` ${italicTitle}` : ""}`;
  const titleClassName = `${
    titleInSameLine ? "inline" : "block"
  } font-primary ${titleTextColor} font-bold leading-[1.02] ${currentSize.heading}`.trim();

  const titleNode = (
    <>
      <span className={titleClassName}>
        {title}
        {titleInSameLine && italicTitle ? " " : ""}
      </span>
      {italicTitle && (
        <span
          className={`${
            titleInSameLine ? "inline" : "block"
          } font-italic italic font-normal leading-[1.05] ${currentSize.heading}`}
        >
          {italicTitle}
        </span>
      )}
    </>
  );

  const description = desc && (
    <p
      className={`leading-relaxed ${descTextcolor} ${currentSize.desc} ${descClassName}`.trim()}
    >
      {desc}
    </p>
  );

  if (isRightContent) {
    return (
      <div
        className={`w-full grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-8 items-center ${className}`}
      >
        <h1 className="text-left" aria-label={fullTitle}>
          {titleNode}
        </h1>
        <div className="flex flex-col items-start gap-4">{description}</div>
      </div>
    );
  }

  return (
    <div className={`flex flex-col ${alignClasses[align]} ${className}`}>
      <h1 aria-label={fullTitle}>{titleNode}</h1>
      {description}
    </div>
  );
};

export default Heading;
