"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import mark from "../../public/asserts/MA_mark.png";

const links = [
  ["Home", "home"],
  ["Work", "projects"],
  ["Services", "services"],
  ["Contact", "contact"],
];

// Spreads the buttons along an arc to the left of the reactor.
const RADIUS = 134;
function arcPosition(index, count) {
  const angle = (index / (count - 1) - 0.5) * ((2 * Math.PI) / 3);
  return {
    "--x": `${(-Math.cos(angle) * RADIUS).toFixed(1)}px`,
    "--y": `${(Math.sin(angle) * RADIUS).toFixed(1)}px`,
    "--delay": `${index * 45}ms`,
  };
}

function Reactor() {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <defs>
        <radialGradient id="reactor-core">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".55" stopColor="#c9f6ff" />
          <stop offset="1" stopColor="#4fd2ff" />
        </radialGradient>
        <linearGradient id="reactor-metal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#aeb8c6" />
          <stop offset=".5" stopColor="#3b434f" />
          <stop offset="1" stopColor="#7c8796" />
        </linearGradient>
      </defs>
      <circle cx="50" cy="50" r="47.5" fill="#0b1118" stroke="url(#reactor-metal)" strokeWidth="5" />
      <g className="reactor-coils" fill="none" stroke="#7fe8ff">
        <circle cx="50" cy="50" r="37" strokeWidth="9" pathLength="100" strokeDasharray="7.4 2.6" />
        <circle cx="50" cy="50" r="37" stroke="#0b1118" strokeWidth="1.6" />
      </g>
      <circle cx="50" cy="50" r="29" fill="none" stroke="url(#reactor-metal)" strokeWidth="2" />
      <circle cx="50" cy="50" r="25" fill="url(#reactor-core)" />
    </svg>
  );
}

export default function Header({ hasResume }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const headerRef = useRef(null);
  const buttonRef = useRef(null);

  // The section crossing the middle of the screen is the active one.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const current = entries.find((entry) => entry.isIntersecting);
        if (current) setActive(current.target.id);
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    document.querySelectorAll("main > section[id]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Close on Escape or a click outside the menu.
  useEffect(() => {
    if (!open) return;
    const onKey = (event) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    const onPointer = (event) => {
      if (!headerRef.current?.contains(event.target)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  const close = () => setOpen(false);
  const count = links.length + (hasResume ? 1 : 0);

  return (
    <header ref={headerRef} className="menu" data-open={open}>
      <button
        ref={buttonRef}
        type="button"
        className="reactor"
        aria-expanded={open}
        aria-controls="site-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen(!open)}
      >
        <Reactor />
        <Image src={mark} alt="" width={42} height={30} />
      </button>
      <nav id="site-menu" aria-label="Main">
        {links.map(([label, id], i) => (
          <a
            key={id}
            href={`#${id}`}
            style={arcPosition(i, count)}
            aria-current={active === id ? "true" : undefined}
            onClick={close}
          >
            {label}
          </a>
        ))}
        {hasResume && (
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            style={arcPosition(count - 1, count)}
            onClick={close}
          >
            Resume
          </a>
        )}
      </nav>
    </header>
  );
}
