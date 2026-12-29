"use client";

import { useEffect, useRef } from "react";

const COLS = 46;
const ROWS = 26;

// A wall of blocks behind the portrait. It ripples slowly and rises toward the pointer.
async function createScene(canvas) {
  const [THREE, { RoundedBoxGeometry }] = await Promise.all([
    import("three"),
    import("three/examples/jsm/geometries/RoundedBoxGeometry.js"),
  ]);

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 60);
  camera.position.z = 17;

  const geometry = new RoundedBoxGeometry(0.9, 0.9, 2.4, 2, 0.12);
  const material = new THREE.MeshStandardMaterial({ roughness: 0.38, metalness: 0.25 });
  const wall = new THREE.InstancedMesh(geometry, material, COLS * ROWS);
  wall.frustumCulled = false;
  scene.add(wall);

  scene.add(new THREE.AmbientLight("#8fa6ff", 0.35));
  const key = new THREE.PointLight("#5b82ff", 260, 26);
  key.position.set(0, -1, 6);
  const rim = new THREE.DirectionalLight("#dfe6ff", 0.7);
  rim.position.set(-6, 9, 5);
  scene.add(key, rim);

  const low = new THREE.Color("#0d0f18");
  const high = new THREE.Color(
    getComputedStyle(document.documentElement).getPropertyValue("--accent").trim(),
  );
  const color = new THREE.Color();
  const matrix = new THREE.Matrix4();
  const pointer = { x: 0, y: -1, targetX: 0, targetY: -1 };

  const draw = (seconds) => {
    pointer.x += (pointer.targetX - pointer.x) * 0.06;
    pointer.y += (pointer.targetY - pointer.y) * 0.06;

    let i = 0;
    for (let row = 0; row < ROWS; row++) {
      for (let col = 0; col < COLS; col++) {
        const x = col - (COLS - 1) / 2;
        const y = row - (ROWS - 1) / 2;
        const wave =
          Math.sin(x * 0.42 + seconds * 0.8) * Math.cos(y * 0.5 - seconds * 0.55) * 0.55 +
          Math.sin((x + y) * 0.24 - seconds * 0.6) * 0.45;
        const distance = (x - pointer.x) ** 2 + (y - pointer.y) ** 2;
        const lift = Math.exp(-distance / 9) * 1.7;
        const height = wave + lift;
        wall.setMatrixAt(i, matrix.makeTranslation(x, y, height));
        const mix = Math.min(1, Math.max(0, height * 0.42));
        wall.setColorAt(i, color.lerpColors(low, high, mix));
        i++;
      }
    }
    wall.instanceMatrix.needsUpdate = true;
    wall.instanceColor.needsUpdate = true;

    wall.rotation.set(-0.38 - pointer.y * 0.008, 0.22 + pointer.x * 0.012, 0.06);
    key.position.x = pointer.x * 0.5;
    renderer.render(scene, camera);
  };

  const resize = () => {
    const { clientWidth: width, clientHeight: height } = canvas;
    if (!width || !height) return;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  };

  const point = (event) => {
    const box = canvas.getBoundingClientRect();
    const viewHeight = 2 * camera.position.z * Math.tan((camera.fov * Math.PI) / 360);
    pointer.targetX = ((event.clientX - box.left) / box.width - 0.5) * viewHeight * camera.aspect;
    pointer.targetY = (0.5 - (event.clientY - box.top) / box.height) * viewHeight;
  };

  const dispose = () => {
    wall.dispose();
    geometry.dispose();
    material.dispose();
    renderer.dispose();
  };

  return { draw, resize, point, dispose };
}

export default function HeroScene() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let world;
    let frame = 0;
    let visible = false;
    let cancelled = false;

    const loop = (time) => {
      world.draw(time / 1000);
      frame = requestAnimationFrame(loop);
    };
    // Animate only while the hero is on screen and motion is allowed.
    const update = () => {
      cancelAnimationFrame(frame);
      if (!world) return;
      if (reduced.matches) world.draw(2);
      else if (visible) frame = requestAnimationFrame(loop);
    };
    const onPointer = (event) => {
      if (visible && !reduced.matches) world?.point(event);
    };

    const resizeObserver = new ResizeObserver(() => {
      world?.resize();
      if (reduced.matches) world?.draw(2);
    });
    const viewObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });

    createScene(canvas)
      .then((created) => {
        if (cancelled) return created.dispose();
        world = created;
        world.resize();
        canvas.dataset.ready = "true";
        resizeObserver.observe(canvas);
        viewObserver.observe(canvas);
        update();
      })
      .catch(() => {
        // No WebGL: the hero keeps its CSS glow.
      });

    window.addEventListener("pointermove", onPointer, { passive: true });
    reduced.addEventListener("change", update);

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      viewObserver.disconnect();
      window.removeEventListener("pointermove", onPointer);
      reduced.removeEventListener("change", update);
      world?.dispose();
    };
  }, []);

  return <canvas ref={ref} className="hero-scene" aria-hidden="true" />;
}
