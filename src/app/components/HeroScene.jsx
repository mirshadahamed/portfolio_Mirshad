"use client";

import { useEffect, useRef } from "react";

const RIBBONS = [
  {
    words: ["React", "Next.js", "TypeScript", "Node.js"],
    radius: 3.3, height: 0.62, tilt: 0.3, roll: 0.2, speed: 0.22,
    background: "accent", text: "#07090c",
  },
  {
    words: ["Kotlin", "React Native", "Firebase", "MongoDB", "Figma"],
    radius: 3.85, height: 0.4, tilt: 0.42, roll: -0.3, speed: -0.16,
    background: "#f5f5f7", text: "#07090c",
  },
];
const CUBES = 46;

// Draws the words evenly spaced, so the strip repeats without a seam.
function drawStrip({ words, background, text, radius, height }, family, accent) {
  const canvas = document.createElement("canvas");
  canvas.width = 4096;
  canvas.height = Math.round((canvas.width * height) / (Math.PI * radius));
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = background === "accent" ? accent : background;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = text;
  ctx.font = `800 ${canvas.height * 0.66}px ${family}`;
  ctx.textBaseline = "middle";
  const widths = words.map((word) => ctx.measureText(word).width);
  const gap = (canvas.width - widths.reduce((a, b) => a + b, 0)) / words.length;
  let x = gap / 2;
  words.forEach((word, i) => {
    ctx.fillText(word, x, canvas.height * 0.54);
    x += widths[i] + gap;
  });
  return canvas;
}

// Ribbons orbit the portrait. The scene is drawn twice: the far half on a canvas
// behind the photo, the near half on a canvas in front of it.
async function createScene(backCanvas, frontCanvas) {
  const THREE = await import("three");
  const family = getComputedStyle(document.body).fontFamily;
  const accent = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim();
  await document.fonts.load(`800 100px ${family}`).catch(() => {});

  const makeRenderer = (canvas, normalZ) => {
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.clippingPlanes = [new THREE.Plane(new THREE.Vector3(0, 0, normalZ), 0)];
    return renderer;
  };
  const renderers = [makeRenderer(backCanvas, -1), makeRenderer(frontCanvas, 1)];

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 50);
  camera.position.z = 14;
  const world = new THREE.Group();
  world.position.y = 0.1;
  scene.add(world);

  scene.add(new THREE.AmbientLight("#ffffff", 1.5));
  const key = new THREE.DirectionalLight("#ffffff", 2.4);
  key.position.set(-3, 4, 8);
  scene.add(key);

  const disposables = [];
  const ribbons = RIBBONS.map((ribbon) => {
    const texture = new THREE.CanvasTexture(drawStrip(ribbon, family, accent));
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.wrapS = THREE.RepeatWrapping;
    texture.repeat.x = 2;
    texture.anisotropy = 8;
    const geometry = new THREE.CylinderGeometry(
      ribbon.radius, ribbon.radius, ribbon.height, 160, 1, true,
    );
    const outside = new THREE.MeshStandardMaterial({ map: texture, roughness: 0.5 });
    const inside = new THREE.MeshBasicMaterial({
      map: texture, side: THREE.BackSide, color: "#3f5866",
    });
    const spin = new THREE.Group();
    spin.add(new THREE.Mesh(geometry, outside), new THREE.Mesh(geometry, inside));
    const orbit = new THREE.Group();
    orbit.rotation.set(ribbon.tilt, 0, ribbon.roll);
    orbit.add(spin);
    world.add(orbit);
    disposables.push(texture, geometry, outside, inside);
    return { ...ribbon, spin, orbit };
  });

  const cubeGeometry = new THREE.BoxGeometry(1, 1, 1);
  const cubeMaterial = new THREE.MeshStandardMaterial({ color: accent, roughness: 0.35 });
  const cubes = new THREE.InstancedMesh(cubeGeometry, cubeMaterial, CUBES);
  cubes.frustumCulled = false;
  world.add(cubes);
  disposables.push(cubeGeometry, cubeMaterial, cubes);
  const dummy = new THREE.Object3D();

  const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };

  const draw = (seconds) => {
    pointer.x += (pointer.targetX - pointer.x) * 0.05;
    pointer.y += (pointer.targetY - pointer.y) * 0.05;

    ribbons.forEach(({ spin, orbit, speed, tilt, roll }, i) => {
      spin.rotation.y = seconds * speed;
      orbit.rotation.x = tilt + Math.sin(seconds * 0.5 + i * 2) * 0.05 + pointer.y * 0.12;
      orbit.rotation.z = roll + Math.sin(seconds * 0.4 + i) * 0.05 - pointer.x * 0.14;
    });

    for (let i = 0; i < CUBES; i++) {
      // Golden-angle spacing scatters the cubes without random values.
      const angle = i * 2.39996 + seconds * (0.1 + (i % 5) * 0.015);
      const radius = 2.7 + ((i * 7) % 11) * 0.2;
      dummy.position.set(
        Math.cos(angle) * radius,
        (((i * 13) % CUBES) / CUBES - 0.5) * 6 + Math.sin(seconds * 0.6 + i) * 0.2,
        Math.sin(angle) * radius,
      );
      dummy.rotation.set(seconds * 0.4 + i, seconds * 0.3 + i * 2, 0);
      // Cubes shrink away as they pass in front of the portrait, keeping the face clear.
      const clear = dummy.position.z < 0 ? 1 : THREE.MathUtils.smoothstep(Math.abs(dummy.position.x), 0.8, 1.5);
      dummy.scale.setScalar((0.05 + (i % 4) * 0.035) * clear);
      dummy.updateMatrix();
      cubes.setMatrixAt(i, dummy.matrix);
    }
    cubes.instanceMatrix.needsUpdate = true;

    renderers.forEach((renderer) => renderer.render(scene, camera));
  };

  const resize = () => {
    const { clientWidth: width, clientHeight: height } = backCanvas;
    if (!width || !height) return;
    renderers.forEach((renderer) => renderer.setSize(width, height, false));
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    // Wide screens: fit between the side texts. Small screens: fill the width.
    const viewWidth = 2 * camera.position.z * Math.tan((camera.fov * Math.PI) / 360) * camera.aspect;
    world.scale.setScalar(Math.min(1, width > 820 ? viewWidth / 18 : viewWidth / 8.6));
  };

  const point = (event) => {
    pointer.targetX = (event.clientX / window.innerWidth) * 2 - 1;
    pointer.targetY = (event.clientY / window.innerHeight) * 2 - 1;
  };

  const dispose = () => {
    disposables.forEach((item) => item.dispose());
    renderers.forEach((renderer) => renderer.dispose());
  };

  return { draw, resize, point, dispose };
}

export default function HeroScene({ children }) {
  const backRef = useRef(null);
  const frontRef = useRef(null);

  useEffect(() => {
    const back = backRef.current;
    const front = frontRef.current;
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

    createScene(back, front)
      .then((created) => {
        if (cancelled) return created.dispose();
        world = created;
        world.resize();
        back.dataset.ready = front.dataset.ready = "true";
        resizeObserver.observe(back);
        viewObserver.observe(back);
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

  return (
    <>
      <canvas ref={backRef} className="hero-scene" aria-hidden="true" />
      {children}
      <canvas ref={frontRef} className="hero-scene hero-scene-front" aria-hidden="true" />
    </>
  );
}
