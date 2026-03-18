"use client";

import { motion } from "framer-motion";
import { Reveal } from "./Reveal";

interface SectionHeadingProps {
  title: string;
  highlight?: string;
  className?: string;
  align?: "center" | "left";
  delay?: number;
  noUnderline?: boolean;
  textColor?: string;
}

export const SectionHeading = ({
  title,
  highlight,
  className = "",
  align = "center",
  delay = 0,
  noUnderline = false,
  textColor = "text-white",
}: SectionHeadingProps) => {
  const parts = highlight ? title.split(highlight) : [title];

  return (
    <Reveal delay={delay}>
      <div
        className={`flex flex-col ${
          align === "center" ? "items-center text-center" : "items-start text-left"
        } mb-12`}
      >
        <div className="inline-block relative">
          <h2
            className={`text-4xl md:text-5xl font-bold tracking-tight ${textColor} ${className}`}
          >
            {parts[0]}
            {highlight && <span className="text-[#00a5e0]">{highlight}</span>}
            {parts[1]}
          </h2>
          {!noUnderline && (
            <div
              className={`h-1.5 w-full bg-[#00a5e0] mt-1 rounded-full`}
            />
          )}
        </div>
      </div>
    </Reveal>
  );
};
