"use client";

import { useEffect, useRef } from "react";
import Image, { getImageProps } from "next/image";
import portrait from "../../public/asserts/my_portrait.png";
import logo from "../../public/asserts/MA_mark.png";
import { EMAIL } from "../links";

const CARD = { width: 2.7, height: 3.9, radius: 0.17, depth: 0.07 };
const ROPE_POINTS = 7;
const INK = "#0d0f11";
const PAPER = "#f4f5f3";

const loadImage = (source, width) =>
  new Promise((resolve, reject) => {
    const image = new window.Image();
    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = getImageProps({ src: source, alt: "", width }).props.src;
  });

function face(paint) {
  const canvas = document.createElement("canvas");
  canvas.width = 1080;
  canvas.height = 1560;
  paint(canvas.getContext("2d"), canvas.width, canvas.height);
  return canvas;
}

// The logo file is orange: redraw its shape in one flat colour.
function tint(image, color) {
  const canvas = document.createElement("canvas");
  canvas.width = image.width;
  canvas.height = image.height;
  const ctx = canvas.getContext("2d");
  ctx.drawImage(image, 0, 0);
  ctx.globalCompositeOperation = "source-in";
  ctx.fillStyle = color;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  return canvas;
}

function drawFront(photo, mark, family, accent) {
  return face((ctx, w, h) => {
    ctx.fillStyle = PAPER;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = accent;
    ctx.fillRect(0, 0, w, 1110);
    const width = 1190;
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, w, 1110);
    ctx.clip();
    ctx.drawImage(photo, w / 2 - width * 0.51, 145, width, (width * photo.height) / photo.width);
    ctx.restore();
    ctx.drawImage(tint(mark, INK), 64, 150, 150, (150 * mark.height) / mark.width);
    ctx.fillStyle = INK;
    ctx.font = `700 118px ${family}`;
    ctx.letterSpacing = "-4px";
    ctx.fillText("Mirshad Ahamed", 64, 1268, w - 128);
    ctx.letterSpacing = "0px";
    ctx.font = `500 58px ${family}`;
    ctx.fillText("Full stack developer", 64, 1362);
    ctx.fillStyle = "#59626a";
    ctx.font = `500 46px ${family}`;
    ctx.fillText("Sri Lanka", 64, 1474);
    ctx.textAlign = "right";
    ctx.fillText("Open to work", w - 64, 1474);
  });
}

function drawBack(mark, family, accent) {
  return face((ctx, w, h) => {
    ctx.fillStyle = "#1b1f23";
    ctx.fillRect(0, 0, w, h);
    const width = 560;
    const height = (width * mark.height) / mark.width;
    ctx.drawImage(tint(mark, accent), (w - width) / 2, 520, width, height);
    ctx.fillStyle = PAPER;
    ctx.textAlign = "center";
    ctx.font = `500 54px ${family}`;
    ctx.fillText(EMAIL, w / 2, 1420, w - 120);
  });
}

// An ID badge on a lanyard, simulated with Verlet points. It can be dragged and thrown.
async function createBadge(canvas) {
  const [THREE, { RoomEnvironment }, photo, mark] = await Promise.all([
    import("three"),
    import("three/examples/jsm/environments/RoomEnvironment.js"),
    loadImage(portrait, 640),
    loadImage(logo, 256),
  ]);
  const style = getComputedStyle(document.documentElement);
  const accent = style.getPropertyValue("--accent").trim();
  const family = getComputedStyle(document.body).fontFamily;
  await Promise.all([500, 700].map((w) => document.fonts.load(`${w} 50px ${family}`))).catch(() => {});

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const environment = pmrem.fromScene(new RoomEnvironment(), 0.04);
  scene.environment = environment.texture;
  scene.environmentIntensity = 0.55;
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 60);
  const key = new THREE.DirectionalLight("#ffffff", 1.5);
  key.position.set(-3, 4, 8);
  scene.add(key);

  const texture = (source) => {
    const map = new THREE.CanvasTexture(source);
    map.colorSpace = THREE.SRGBColorSpace;
    map.anisotropy = 16;
    return map;
  };

  // Card
  const { width: W, height: H, radius: R, depth: D } = CARD;
  const outline = new THREE.Shape();
  outline.moveTo(-W / 2 + R, -H / 2);
  outline.lineTo(W / 2 - R, -H / 2).quadraticCurveTo(W / 2, -H / 2, W / 2, -H / 2 + R);
  outline.lineTo(W / 2, H / 2 - R).quadraticCurveTo(W / 2, H / 2, W / 2 - R, H / 2);
  outline.lineTo(-W / 2 + R, H / 2).quadraticCurveTo(-W / 2, H / 2, -W / 2, H / 2 - R);
  outline.lineTo(-W / 2, -H / 2 + R).quadraticCurveTo(-W / 2, -H / 2, -W / 2 + R, -H / 2);
  const slot = new THREE.Path();
  const slotY = H / 2 - 0.2;
  slot.absellipse(0, slotY, 0.3, 0.07, 0, Math.PI * 2);
  outline.holes.push(slot);

  const faceGeometry = new THREE.ShapeGeometry(outline, 24);
  const uv = faceGeometry.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / W + 0.5, uv.getY(i) / H + 0.5);
  const glossy = (map) =>
    new THREE.MeshPhysicalMaterial({ map, roughness: 0.5, clearcoat: 0.7, clearcoatRoughness: 0.18 });

  const card = new THREE.Group();
  const front = new THREE.Mesh(faceGeometry, glossy(texture(drawFront(photo, mark, family, accent))));
  front.position.z = D / 2 + 0.002;
  const back = new THREE.Mesh(faceGeometry, glossy(texture(drawBack(mark, family, accent))));
  back.position.z = -D / 2 - 0.002;
  back.rotation.y = Math.PI;
  const edge = new THREE.Mesh(
    new THREE.ExtrudeGeometry(outline, { depth: D, bevelEnabled: false, curveSegments: 24 }),
    new THREE.MeshStandardMaterial({ color: "#c9cfcc", roughness: 0.4 }),
  );
  edge.position.z = -D / 2;
  const metal = new THREE.MeshStandardMaterial({ color: "#d7dcdf", metalness: 1, roughness: 0.25 });
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.035, 14, 40), metal);
  ring.position.y = H / 2 - 0.04;
  ring.rotation.y = Math.PI / 2;
  const clasp = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.24, 0.1), metal);
  clasp.position.y = H / 2 + 0.24;
  card.add(front, back, edge, ring, clasp);
  scene.add(card);

  // Strap
  const SEGMENTS = 48;
  const strapGeometry = new THREE.BufferGeometry();
  const strapPositions = new THREE.BufferAttribute(new Float32Array((SEGMENTS + 1) * 6), 3);
  strapPositions.setUsage(THREE.DynamicDrawUsage);
  const strapIndex = [];
  for (let i = 0; i < SEGMENTS; i++) {
    const a = i * 2;
    strapIndex.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
  }
  strapGeometry.setAttribute("position", strapPositions);
  strapGeometry.setIndex(strapIndex);
  const strap = new THREE.Mesh(
    strapGeometry,
    new THREE.MeshStandardMaterial({ color: accent, roughness: 0.8, side: THREE.DoubleSide }),
  );
  strap.frustumCulled = false;
  scene.add(strap);

  // Physics: rope points, then the card's top and bottom
  const top = new THREE.Vector3(0, 5.2, 0);
  const ropeLength = 0.5;
  const points = [];
  for (let i = 0; i <= ROPE_POINTS; i++) {
    const last = i === ROPE_POINTS;
    // Starts pulled to the side, so it swings in on load.
    const along = last ? (ROPE_POINTS - 1) * ropeLength + H : i * ropeLength;
    const p = new THREE.Vector3(along * 0.5, top.y - along * 0.86, 0);
    points.push({ p, old: p.clone(), length: last ? H + 0.3 : ropeLength });
  }
  const cardTop = points[ROPE_POINTS - 1];
  const cardBottom = points[ROPE_POINTS];
  const yaw = { angle: -1.4, speed: 0 };
  const grab = { on: false, target: new THREE.Vector3(), offset: new THREE.Vector3(), at: 0.5 };
  const delta = new THREE.Vector3();

  const step = (dt, seconds) => {
    const breeze = Math.sin(seconds * 0.9) * 0.5;
    points.forEach(({ p, old }, i) => {
      if (!i) return;
      delta.subVectors(p, old).multiplyScalar(0.988);
      old.copy(p);
      p.add(delta);
      p.y -= 16 * dt * dt;
      p.x += breeze * dt * dt;
    });
    if (grab.on) {
      // Pull the held spot on the card toward the pointer.
      delta.lerpVectors(cardTop.p, cardBottom.p, grab.at).sub(grab.target).multiplyScalar(-0.35);
      cardTop.p.add(delta);
      cardBottom.p.add(delta);
    }
    for (let k = 0; k < 14; k++) {
      for (let i = 1; i < points.length; i++) {
        const a = points[i - 1];
        const b = points[i];
        delta.subVectors(b.p, a.p);
        const length = delta.length() || 0.001;
        delta.multiplyScalar((length - b.length) / length);
        if (i === 1) b.p.sub(delta);
        else {
          // The card is heavier than the strap, so the strap gives way first.
          const share = i === ROPE_POINTS ? 0.5 : i === ROPE_POINTS - 1 ? 0.8 : 0.5;
          a.p.addScaledVector(delta, share);
          b.p.addScaledVector(delta, share - 1);
        }
      }
    }
    const sideways = cardBottom.p.x - cardBottom.old.x;
    const rest = Math.sin(seconds * 0.7) * 0.28;
    yaw.speed += ((rest - yaw.angle) * 9 - yaw.speed * 1.5) * dt + sideways * 0.9;
    yaw.angle += yaw.speed * dt;
  };

  const up = new THREE.Vector3();
  const side = new THREE.Vector3();
  const forward = new THREE.Vector3();
  const basis = new THREE.Matrix4();
  const spin = new THREE.Quaternion();
  const axisY = new THREE.Vector3(0, 1, 0);
  const sample = new THREE.Vector3();
  const curve = new THREE.CatmullRomCurve3(points.slice(0, ROPE_POINTS).map(({ p }) => p));

  const place = () => {
    up.subVectors(cardTop.p, cardBottom.p).normalize();
    side.set(up.y, -up.x, 0).normalize();
    forward.crossVectors(side, up).normalize();
    basis.makeBasis(side, up, forward);
    card.quaternion.setFromRotationMatrix(basis).multiply(spin.setFromAxisAngle(axisY, yaw.angle));
    card.position.copy(cardTop.p).addScaledVector(up, -H / 2 - 0.3);

    for (let i = 0; i <= SEGMENTS; i++) {
      const t = i / SEGMENTS;
      curve.getPoint(t, sample);
      // The strap twists with the card toward its lower end.
      const twist = yaw.angle * t * t;
      const x = Math.cos(twist) * 0.17;
      const z = -Math.sin(twist) * 0.17;
      strapPositions.setXYZ(i * 2, sample.x - x, sample.y, sample.z - z);
      strapPositions.setXYZ(i * 2 + 1, sample.x + x, sample.y, sample.z + z);
    }
    strapPositions.needsUpdate = true;
    strapGeometry.computeVertexNormals();
  };

  let previous = null;
  let spare = 0;
  const TICK = 1 / 120;
  const draw = (seconds) => {
    spare += Math.min(0.05, seconds - (previous ?? seconds));
    previous = seconds;
    while (spare >= TICK) {
      step(TICK, seconds);
      spare -= TICK;
    }
    place();
    renderer.render(scene, camera);
  };
  // A still frame with the badge hanging at rest, for reduced motion.
  const settle = () => {
    points.forEach(({ p, old }, i) => {
      p.set(0, top.y - (i === ROPE_POINTS ? (i - 1) * ropeLength + H + 0.3 : i * ropeLength), 0);
      old.copy(p);
    });
    yaw.angle = -0.2;
    place();
    renderer.render(scene, camera);
  };

  const resize = () => {
    const { clientWidth: width, clientHeight: height } = canvas;
    if (!width || !height) return;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    // Show the whole badge, whatever shape the canvas is.
    const view = Math.max(7.4, 4.3 / camera.aspect);
    camera.position.set(0, 4.5 - view / 2, view / (2 * Math.tan((camera.fov * Math.PI) / 360)));
    camera.updateProjectionMatrix();
  };

  const ray = new THREE.Raycaster();
  const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
  const mouse = new THREE.Vector2();
  const aim = (event) => {
    const box = canvas.getBoundingClientRect();
    mouse.set(((event.clientX - box.left) / box.width) * 2 - 1, 1 - ((event.clientY - box.top) / box.height) * 2);
    ray.setFromCamera(mouse, camera);
  };
  const overCard = (event) => {
    aim(event);
    return ray.intersectObjects([front, back], false).length > 0;
  };
  const down = (event) => {
    if (!overCard(event)) return false;
    ray.ray.intersectPlane(plane, grab.target);
    grab.at = THREE.MathUtils.clamp(
      cardTop.p.distanceTo(grab.target) / cardTop.p.distanceTo(cardBottom.p), 0, 1,
    );
    grab.on = true;
    return true;
  };
  const move = (event) => {
    aim(event);
    ray.ray.intersectPlane(plane, grab.target);
  };
  const release = () => { grab.on = false; };

  const dispose = () => {
    scene.traverse(({ geometry, material }) => {
      geometry?.dispose();
      material?.map?.dispose();
      material?.dispose();
    });
    environment.dispose();
    pmrem.dispose();
    renderer.dispose();
  };

  return { draw, settle, resize, overCard, down, move, release, dispose, grab };
}

export default function Badge() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let badge;
    let frame = 0;
    let visible = false;
    let cancelled = false;

    const loop = (time) => {
      badge.draw(time / 1000);
      frame = requestAnimationFrame(loop);
    };
    // Animate only while on screen and motion is allowed.
    const update = () => {
      cancelAnimationFrame(frame);
      if (!badge) return;
      if (reduced.matches) badge.settle();
      else if (visible) frame = requestAnimationFrame(loop);
    };
    const resizeObserver = new ResizeObserver(() => {
      badge?.resize();
      if (reduced.matches) badge?.settle();
    });
    const viewObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });

    const onDown = (event) => {
      if (reduced.matches || !badge?.down(event)) return;
      canvas.setPointerCapture(event.pointerId);
      canvas.style.cursor = "grabbing";
    };
    const onMove = (event) => {
      if (!badge || reduced.matches) return;
      if (badge.grab.on) badge.move(event);
      else canvas.style.cursor = badge.overCard(event) ? "grab" : "";
    };
    const onUp = () => {
      badge?.release();
      canvas.style.cursor = "";
    };
    const listeners = {
      pointerdown: onDown, pointermove: onMove, pointerup: onUp, pointercancel: onUp,
    };

    createBadge(canvas)
      .then((created) => {
        if (cancelled) return created.dispose();
        badge = created;
        badge.resize();
        canvas.parentElement.dataset.ready = "true";
        resizeObserver.observe(canvas);
        viewObserver.observe(canvas);
        Object.entries(listeners).forEach(([type, fn]) => canvas.addEventListener(type, fn));
      })
      .catch(() => {
        // No WebGL: the plain portrait stays in place.
      });
    reduced.addEventListener("change", update);

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      viewObserver.disconnect();
      Object.entries(listeners).forEach(([type, fn]) => canvas.removeEventListener(type, fn));
      reduced.removeEventListener("change", update);
      badge?.dispose();
    };
  }, []);

  return (
    <div className="badge">
      <Image src={portrait} alt="Mirshad Ahamed in a black suit, red tie and glasses" priority sizes="400px" />
      <canvas ref={ref} aria-hidden="true" />
    </div>
  );
}
