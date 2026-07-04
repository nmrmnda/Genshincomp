import { useState } from "react";
import { ELEMENT_COLORS } from "../lib/recommend";

/**
 * Character portrait with graceful fallback.
 * Attempts external wiki URL; on error renders an initial-based crest.
 */
export default function CharacterPortrait({
  name,
  src,
  element,
  size = "md",
  className = "",
  testId,
}) {
  const [failed, setFailed] = useState(false);
  const dims =
    size === "xs"
      ? "h-10 w-10"
      : size === "sm"
        ? "h-14 w-14"
        : size === "lg"
          ? "h-32 w-32"
          : size === "xl"
            ? "h-56 w-56"
            : "h-20 w-20";

  const initials = (name || "?")
    .split(/[\s()_-]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((s) => s[0])
    .join("")
    .toUpperCase();

  const elementColor = ELEMENT_COLORS[element] || "#D4AF37";

  if (failed || !src) {
    return (
      <div
        data-testid={testId}
        className={`${dims} ${className} relative flex items-center justify-center overflow-hidden rounded-full`}
        style={{
          background: `radial-gradient(circle at 30% 20%, ${elementColor}44, #121A2F 70%)`,
          border: `1px solid ${elementColor}55`,
        }}
        title={name}
      >
        <span
          className="font-black tracking-widest text-white/90"
          style={{ fontFamily: "'Cinzel', serif", fontSize: size === "xl" ? 42 : 18 }}
        >
          {initials}
        </span>
      </div>
    );
  }

  return (
    <div
      data-testid={testId}
      className={`${dims} ${className} relative overflow-hidden rounded-full`}
      style={{
        background: `radial-gradient(circle at 30% 20%, ${elementColor}44, #121A2F 70%)`,
        border: `1px solid ${elementColor}55`,
      }}
      title={name}
    >
      <img
        src={src}
        alt={name}
        loading="lazy"
        onError={() => setFailed(true)}
        className="h-full w-full object-cover"
        style={{ objectPosition: "center 20%" }}
      />
    </div>
  );
}
