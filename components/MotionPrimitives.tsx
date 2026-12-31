"use client";

import { motion, MotionConfig, type HTMLMotionProps } from "framer-motion";
import type { ReactNode } from "react";

export const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

export interface TextSegment {
  text: string;
  className?: string;
}

interface TextRevealProps {
  text?: string;
  segments?: TextSegment[];
  className?: string;
  as?: "h1" | "h2" | "h3" | "p";
  delay?: number;
  stagger?: number;
  duration?: number;
  immediate?: boolean;
}

export function TextReveal({
  text,
  segments,
  className = "",
  as = "h1",
  delay = 0.05,
  stagger = 0.045,
  duration = 0.48,
  immediate = true,
}: TextRevealProps) {
  const parts: TextSegment[] = segments ?? (text ? [{ text }] : []);

  const tokens: { word: string; className?: string; key: string }[] = [];
  parts.forEach((part, segIdx) => {
    const words = part.text.trim().split(/\s+/).filter(Boolean);
    words.forEach((word, wordIdx) => {
      tokens.push({
        word,
        className: part.className,
        key: `${segIdx}-${wordIdx}-${word}`,
      });
    });
  });

  const MotionTag = motion[as];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        delayChildren: delay,
        staggerChildren: stagger,
      },
    },
  };

  const wordVariants = {
    hidden: { y: "105%", opacity: 0 },
    visible: {
      y: "0%",
      opacity: 1,
      transition: { duration, ease: EASE_OUT },
    },
  };

  const ariaLabel = parts.map((p) => p.text).join(" ").replace(/\s+/g, " ").trim();

  if (immediate) {
    return (
      <MotionTag
        className={className}
        aria-label={ariaLabel}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {tokens.map((token, idx) => (
          <span
            key={token.key}
            aria-hidden="true"
            className="inline-block overflow-hidden align-bottom pb-[0.12em] -mb-[0.12em]"
          >
            <motion.span
              variants={wordVariants}
              className={`inline-block ${token.className ?? ""}`}
            >
              {token.word}
              {idx < tokens.length - 1 ? "\u00A0" : ""}
            </motion.span>
          </span>
        ))}
      </MotionTag>
    );
  }

  return (
    <MotionTag
      className={className}
      aria-label={ariaLabel}
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: "some" }}
    >
      {tokens.map((token, idx) => (
        <span
          key={token.key}
          aria-hidden="true"
          className="inline-block overflow-hidden align-bottom pb-[0.12em] -mb-[0.12em]"
        >
          <motion.span
            variants={wordVariants}
            className={`inline-block ${token.className ?? ""}`}
          >
            {token.word}
            {idx < tokens.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </MotionTag>
  );
}

interface FadeInProps extends HTMLMotionProps<"div"> {
  children: ReactNode;
  delay?: number;
  y?: number;
  immediate?: boolean;
}

export function FadeIn({
  children,
  delay = 0,
  y = 16,
  immediate = false,
  className,
  ...rest
}: FadeInProps) {
  if (immediate) {
    return (
      <motion.div
        initial={{ opacity: 0, y }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay, ease: EASE_OUT }}
        className={className}
        {...rest}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.45, delay, ease: EASE_OUT }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

interface StaggerGridProps extends HTMLMotionProps<"div"> {
  children: ReactNode;
  stagger?: number;
  immediate?: boolean;
}

export function StaggerGrid({
  children,
  stagger = 0.055,
  immediate = false,
  className,
  ...rest
}: StaggerGridProps) {
  const variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: stagger,
      },
    },
  };

  if (immediate) {
    return (
      <motion.div
        variants={variants}
        initial="hidden"
        animate="visible"
        className={className}
        {...rest}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: "some" }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

interface StaggerItemProps extends HTMLMotionProps<"div"> {
  children: ReactNode;
}

export function StaggerItem({
  children,
  className,
  ...rest
}: StaggerItemProps) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 16 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.4, ease: EASE_OUT },
        },
      }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
