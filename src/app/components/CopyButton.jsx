"use client";

import { useState } from "react";

export default function CopyButton({ text, label }) {
  const [status, setStatus] = useState("idle");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setStatus("done");
    } catch {
      setStatus("failed");
    }
    setTimeout(() => setStatus("idle"), 2000);
  };

  return (
    <button type="button" className="btn" onClick={copy}>
      <span aria-live="polite">
        {status === "done" ? "Copied" : status === "failed" ? "Couldn't copy" : label}
      </span>
    </button>
  );
}
