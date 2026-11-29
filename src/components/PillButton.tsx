"use client";

import React from "react";
import Link from "next/link";
import { ArrowRightIcon } from "./Icons";

interface PillButtonProps {
  label: string;
  href?: string;
  type?: "button" | "submit";
  disabled?: boolean;
  isReceived?: boolean;
  className?: string;
  onClick?: () => void;
}

export function PillButton({
  label,
  href,
  type = "button",
  disabled = false,
  isReceived = false,
  className = "",
  onClick,
}: PillButtonProps) {
  const classes = `pill-btn ${isReceived ? "is-received" : ""} ${className}`.trim();

  if (href) {
    return (
      <Link href={href} className={classes} onClick={onClick}>
        <span className="preset-eyebrow pill-btn-label">{label}</span>
        <ArrowRightIcon className="pill-btn-arrow" />
      </Link>
    );
  }

  return (
    <button
      type={type}
      className={classes}
      disabled={disabled}
      onClick={onClick}
    >
      <span className="preset-eyebrow pill-btn-label">{label}</span>
      <ArrowRightIcon className="pill-btn-arrow" />
    </button>
  );
}
