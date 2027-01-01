"use client";

// Turns its content in 3D to follow the mouse.
export default function Tilt({ className, children }) {
  const move = (event) => {
    if (event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width;
    const y = (event.clientY - box.top) / box.height;
    const { style } = event.currentTarget;
    style.setProperty("--ry", `${(x - 0.5) * 16}deg`);
    style.setProperty("--rx", `${(0.5 - y) * 14}deg`);
    style.setProperty("--x", `${x * 100}%`);
    style.setProperty("--y", `${y * 100}%`);
  };
  const leave = (event) => event.currentTarget.removeAttribute("style");
  return (
    <div className={className} onPointerMove={move} onPointerLeave={leave}>
      <div>{children}</div>
    </div>
  );
}
