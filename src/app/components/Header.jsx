"use client";

import { useEffect, useRef, useState } from "react";

const links = ["About", "Experience", "Projects", "Skills", "Contact"];

export default function Header({ hasResume }) {
  const menu = useRef(null);
  const [active, setActive] = useState("home");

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

  const items = (onClick) => (
    <>
      {links.map((label) => {
        const id = label.toLowerCase();
        return (
          <a key={id} href={`#${id}`} aria-current={active === id ? "true" : undefined} onClick={onClick}>
            {label}
          </a>
        );
      })}
      {hasResume && (
        <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" onClick={onClick}>Resume</a>
      )}
    </>
  );

  return (
    <header className="bar">
      <a href="#home" className="bar-logo" aria-label="Mirshad Ahamed, back to top" />
      <nav className="bar-links" aria-label="Main">{items()}</nav>
      <button type="button" className="btn btn-line bar-menu" popoverTarget="site-menu">Menu</button>
      <nav ref={menu} id="site-menu" popover="auto" aria-label="Main">
        {items(() => menu.current?.hidePopover())}
      </nav>
    </header>
  );
}
