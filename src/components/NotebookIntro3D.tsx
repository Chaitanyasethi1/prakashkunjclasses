"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

export const INTRO_DURATION = 2.9; // Smooth, crisp, strictly under 3 seconds

function smoothstep01(t: number): number {
  const x = THREE.MathUtils.clamp(t, 0, 1);
  return x * x * x * (x * (x * 6 - 15) + 10); // quintic smootherstep (zero velocity & accel kinks!)
}

function createDawnSkyTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext("2d")!;

  // Warm Indian dawn gradient (cream → apricot → soft marigold horizon — zero purple/blue)
  const sky = ctx.createLinearGradient(0, 0, 0, 512);
  sky.addColorStop(0.0, "#EFE5D6");
  sky.addColorStop(0.4, "#F7E6CE");
  sky.addColorStop(0.7, "#FCE2BE");
  sky.addColorStop(0.88, "#F8CFA0");
  sky.addColorStop(1.0, "#EBC090");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 1024, 512);

  // Slightly richer soft watercolor clouds so they read clearly against dawn sky
  const wisps = [
    { x: 185, y: 175, rx: 165, ry: 36, a: 0.72 },
    { x: 270, y: 158, rx: 118, ry: 30, a: 0.68 },
    { x: 755, y: 152, rx: 195, ry: 40, a: 0.75 },
    { x: 850, y: 178, rx: 138, ry: 28, a: 0.66 },
    { x: 520, y: 118, rx: 158, ry: 28, a: 0.62 },
    { x: 120, y: 265, rx: 145, ry: 26, a: 0.52 },
    { x: 910, y: 258, rx: 155, ry: 28, a: 0.56 },
  ];
  wisps.forEach((w) => {
    const g = ctx.createRadialGradient(w.x, w.y, 10, w.x, w.y, w.rx);
    g.addColorStop(0, `rgba(255, 249, 240, ${w.a})`);
    g.addColorStop(0.55, `rgba(255, 238, 214, ${w.a * 0.55})`);
    g.addColorStop(1, "rgba(255, 238, 214, 0)");
    ctx.save();
    ctx.translate(w.x, w.y);
    ctx.scale(1, w.ry / w.rx);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, w.rx, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  });

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createSoftShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d")!;
  const g = ctx.createRadialGradient(128, 128, 18, 128, 128, 120);
  g.addColorStop(0, "rgba(56, 36, 16, 0.42)");
  g.addColorStop(0.55, "rgba(56, 36, 16, 0.16)");
  g.addColorStop(1, "rgba(56, 36, 16, 0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);
  return new THREE.CanvasTexture(canvas);
}

function createSunGlowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d")!;
  const g = ctx.createRadialGradient(256, 256, 20, 256, 256, 250);
  g.addColorStop(0, "rgba(255, 212, 118, 0.92)");
  g.addColorStop(0.32, "rgba(245, 166, 35, 0.46)");
  g.addColorStop(0.62, "rgba(248, 200, 118, 0.18)");
  g.addColorStop(1, "rgba(248, 200, 118, 0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 512);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createCoverTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 680;
  const ctx = canvas.getContext("2d")!;

  // Exact logo deep midnight navy
  ctx.fillStyle = "#061B3A";
  ctx.fillRect(0, 0, 512, 680);
  ctx.strokeStyle = "rgba(255,255,255,0.035)";
  ctx.lineWidth = 1;
  for (let i = 0; i < 680; i += 6) {
    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(512, i);
    ctx.stroke();
  }

  // Subtle gold embossed outer frame
  ctx.strokeStyle = "rgba(232, 146, 12, 0.55)";
  ctx.lineWidth = 4;
  ctx.strokeRect(26, 26, 460, 628);

  // Cream visiting-card style school notebook label
  ctx.fillStyle = "#FBF3D5";
  ctx.fillRect(88, 178, 336, 210);
  ctx.strokeStyle = "#D64533";
  ctx.lineWidth = 3;
  ctx.strokeRect(98, 188, 316, 190);
  ctx.strokeStyle = "#FFB000";
  ctx.lineWidth = 1.5;
  ctx.strokeRect(104, 194, 304, 178);

  // Label heading (matches Prakash Kunj visiting card)
  ctx.fillStyle = "#16305B";
  ctx.font = "bold 30px Georgia, serif";
  ctx.textAlign = "center";
  ctx.fillText("Prakash Kunj", 256, 250);

  ctx.fillStyle = "#C83E37";
  ctx.font = "bold 14px monospace";
  ctx.fillText("EDUCATION INSTITUTE", 256, 276);

  // Thin ruled fill-in lines on label
  ctx.strokeStyle = "#8AA8CA";
  ctx.lineWidth = 1.8;
  [310, 342].forEach((y) => {
    ctx.beginPath();
    ctx.moveTo(132, y);
    ctx.lineTo(380, y);
    ctx.stroke();
  });

  ctx.fillStyle = "#16305B";
  ctx.font = "italic 16px Georgia, serif";
  ctx.fillText("Class VI–XII · Rohini Sec-1", 256, 336);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function createRuledPageTexture(side: "left" | "right" | "blank"): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 680;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = "#FBF6EA";
  ctx.fillRect(0, 0, 512, 680);

  // Soft gutter crease shading
  const grad = ctx.createLinearGradient(
    side === "left" ? 512 : 0,
    0,
    side === "left" ? 415 : 95,
    0
  );
  grad.addColorStop(0, "rgba(70, 50, 28, 0.18)");
  grad.addColorStop(1, "rgba(70, 50, 28, 0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 680);

  // Horizontal ink-blue rules
  ctx.strokeStyle = "#A4C0E2";
  ctx.lineWidth = 2;
  for (let y = 96; y < 650; y += 34) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(512, y);
    ctx.stroke();
  }

  // Top double red margin line
  ctx.strokeStyle = "#D64533";
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(0, 72);
  ctx.lineTo(512, 72);
  ctx.moveTo(0, 78);
  ctx.lineTo(512, 78);
  ctx.stroke();

  // Vertical red margin line
  const mx = side === "left" ? 72 : 60;
  ctx.beginPath();
  ctx.moveTo(mx, 0);
  ctx.lineTo(mx, 680);
  ctx.stroke();

  if (side === "right") {
    // Neat notebook heading + geometry sketch
    ctx.fillStyle = "#C83E37";
    ctx.font = "bold 17px monospace";
    ctx.fillText("PG. 01", 408, 52);

    ctx.fillStyle = "#16305B";
    ctx.font = "italic 700 32px Georgia, serif";
    ctx.fillText("Strong basics.", 92, 134);

    // Right triangle sketch
    ctx.strokeStyle = "#16305B";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(106, 294);
    ctx.lineTo(290, 294);
    ctx.lineTo(106, 178);
    ctx.closePath();
    ctx.stroke();
    ctx.strokeStyle = "#D64533";
    ctx.lineWidth = 2.4;
    ctx.strokeRect(106, 272, 22, 22);

    ctx.fillStyle = "#16305B";
    ctx.font = "italic 600 30px Georgia, serif";
    ctx.fillText("a² + b² = c²", 104, 344);

    ctx.fillStyle = "#1B3B2B";
    ctx.font = "italic 600 26px Georgia, serif";
    ctx.fillText("Confident exams.", 92, 424);

    // Teacher's red-pen tick
    ctx.strokeStyle = "#D64533";
    ctx.lineWidth = 5.5;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(356, 228);
    ctx.lineTo(384, 258);
    ctx.lineTo(440, 192);
    ctx.stroke();
  } else if (side === "left") {
    ctx.fillStyle = "#4B5D75";
    ctx.font = "italic 22px Georgia, serif";
    ctx.fillText("Index", 98, 128);
    ctx.fillStyle = "#16305B";
    ctx.font = "500 20px Georgia, serif";
    ["1. Maths", "2. Science", "3. Accounts", "4. Home Tuition"].forEach((line, idx) => {
      ctx.fillText(line, 98, 194 + idx * 68);
    });
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function createWoodTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#BD8F60";
  ctx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 90; i++) {
    const y = (i / 90) * 512;
    ctx.strokeStyle =
      i % 4 === 0 ? "rgba(92,56,26,0.14)" : i % 2 === 0 ? "rgba(224,186,136,0.12)" : "rgba(120,78,38,0.08)";
    ctx.lineWidth = 1 + (i % 4) * 0.9;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.bezierCurveTo(170, y + Math.sin(i * 0.8) * 5, 340, y - Math.cos(i * 0.5) * 5, 512, y);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 2);
  return tex;
}

function createSymbolTexture(symbol: string, color: string): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d")!;
  ctx.clearRect(0, 0, 256, 256);
  ctx.shadowColor = "rgba(245, 166, 35, 0.25)";
  ctx.shadowBlur = 12;
  ctx.fillStyle = color;
  ctx.font = "italic 700 112px Georgia, serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(symbol, 128, 132);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function ClothBook({
  width,
  height,
  depth,
  coverColor,
  bandColor = "#E0AE52",
  position,
  rotation,
}: {
  width: number;
  height: number;
  depth: number;
  coverColor: string;
  bandColor?: string;
  position: [number, number, number];
  rotation: [number, number, number];
}) {
  const boardT = 0.036;
  const pageH = height - boardT * 2;
  return (
    <group position={position} rotation={rotation}>
      <mesh position={[0, -height / 2 + boardT / 2, 0]}>
        <boxGeometry args={[width, boardT, depth]} />
        <meshStandardMaterial color={coverColor} roughness={0.85} />
      </mesh>
      <mesh position={[0, height / 2 - boardT / 2, 0]}>
        <boxGeometry args={[width, boardT, depth]} />
        <meshStandardMaterial color={coverColor} roughness={0.85} />
      </mesh>
      <mesh position={[-width / 2 + 0.045, 0, 0]}>
        <boxGeometry args={[0.09, height, depth]} />
        <meshStandardMaterial color={coverColor} roughness={0.82} />
      </mesh>
      {/* Decorative spine bands */}
      {[-0.32, 0.32].map((zOff) => (
        <mesh key={zOff} position={[-width / 2 - 0.002, 0, depth * zOff]}>
          <boxGeometry args={[0.008, height * 0.88, 0.055]} />
          <meshStandardMaterial color={bandColor} roughness={0.5} />
        </mesh>
      ))}
      {/* Cleanly inset cream page block (zero z-fighting) */}
      <mesh position={[0.045, 0, 0]}>
        <boxGeometry args={[width - 0.16, pageH - 0.006, depth - 0.1]} />
        <meshStandardMaterial color="#F5ECD7" roughness={0.96} />
      </mesh>
    </group>
  );
}

function SoftCloudPlane({
  position,
  scale,
  speed,
  opacity = 0.65,
}: {
  position: [number, number, number];
  scale: [number, number, number];
  speed: number;
  opacity?: number;
}) {
  const ref = useRef<THREE.Mesh>(null);
  const tex = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 180;
    const ctx = c.getContext("2d")!;
    const puffs = [
      { x: 165, y: 102, rx: 110, ry: 48 },
      { x: 260, y: 78, rx: 130, ry: 58 },
      { x: 355, y: 106, rx: 105, ry: 46 },
    ];
    puffs.forEach((p) => {
      const g = ctx.createRadialGradient(p.x, p.y, 12, p.x, p.y, p.rx);
      g.addColorStop(0, "rgba(255, 250, 242, 0.95)");
      g.addColorStop(0.55, "rgba(252, 232, 206, 0.55)");
      g.addColorStop(1, "rgba(252, 232, 206, 0)");
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.scale(1, p.ry / p.rx);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(0, 0, p.rx, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }, []);

  useEffect(() => () => tex.dispose(), [tex]);

  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.position.x += Math.min(delta, 0.05) * speed;
    }
  });

  return (
    <mesh ref={ref} position={position} scale={scale}>
      <planeGeometry args={[1, 1]} />
      <meshBasicMaterial map={tex} transparent opacity={opacity} depthWrite={false} fog={false} />
    </mesh>
  );
}

function DawnNotebookScene({
  onComplete,
  onProgress,
  onReady,
}: {
  onComplete: () => void;
  onProgress: (p: number) => void;
  onReady?: () => void;
}) {
  const { camera } = useThree();
  const startTimeRef = useRef<number | null>(null);
  const doneRef = useRef(false);
  const lookTargetRef = useRef(new THREE.Vector3());

  const sunGroupRef = useRef<THREE.Group>(null);
  const sunGlowRef = useRef<THREE.MeshBasicMaterial>(null);
  const notebookRootRef = useRef<THREE.Group>(null);
  const coverPivotRef = useRef<THREE.Group>(null);
  const pageTurn1Ref = useRef<THREE.Group>(null);
  const pageTurn2Ref = useRef<THREE.Group>(null);
  const symbolRefs = useRef<(THREE.Mesh | null)[]>([]);
  const raysRef = useRef<THREE.Group>(null);

  const skyTex = useMemo(() => createDawnSkyTexture(), []);
  const shadowTex = useMemo(() => createSoftShadowTexture(), []);
  const sunGlowTex = useMemo(() => createSunGlowTexture(), []);
  const coverTex = useMemo(() => createCoverTexture(), []);
  const leftPageTex = useMemo(() => createRuledPageTexture("left"), []);
  const rightPageTex = useMemo(() => createRuledPageTexture("right"), []);
  const blankPageTex = useMemo(() => createRuledPageTexture("blank"), []);
  const woodTex = useMemo(() => createWoodTexture(), []);

  // ONE continuous C² smooth camera path (zero velocity kink!)
  const cameraCurve = useMemo(
    () =>
      new THREE.CatmullRomCurve3(
        [
          new THREE.Vector3(-0.65, 2.5, 6.2),
          new THREE.Vector3(-0.18, 2.65, 4.9),
          new THREE.Vector3(0.45, 2.48, 3.1),
          new THREE.Vector3(0.62, 1.92, 1.45),
          new THREE.Vector3(0.64, 1.38, 0.28),
        ],
        false,
        "catmullrom",
        0.5
      ),
    []
  );

  const targetCurve = useMemo(
    () =>
      new THREE.CatmullRomCurve3(
        [
          new THREE.Vector3(0.0, 0.72, -0.15),
          new THREE.Vector3(0.08, 0.84, -0.05),
          new THREE.Vector3(0.32, 0.88, 0.0),
          new THREE.Vector3(0.58, 0.84, 0.0),
          new THREE.Vector3(0.64, 0.82, 0.0),
        ],
        false,
        "catmullrom",
        0.5
      ),
    []
  );

  const symbols = useMemo(
    () => [
      { ch: "π", color: "#16305B", x: -0.45, z: 0.22, lift: 1.55, drift: -0.28, delay: 0.62 },
      { ch: "∑", color: "#C83E37", x: 0.42, z: 0.08, lift: 1.85, drift: 0.26, delay: 0.7 },
      { ch: "√", color: "#16305B", x: -0.08, z: -0.28, lift: 2.02, drift: -0.1, delay: 0.76 },
      { ch: "Δ", color: "#1B3B2B", x: 0.68, z: 0.44, lift: 1.45, drift: 0.34, delay: 0.82 },
      { ch: "θ", color: "#C83E37", x: -0.76, z: -0.06, lift: 1.62, drift: -0.32, delay: 0.88 },
      { ch: "∫", color: "#16305B", x: 0.14, z: 0.48, lift: 1.72, drift: 0.18, delay: 0.94 },
      { ch: "+", color: "#E8920C", x: -0.22, z: 0.56, lift: 1.38, drift: -0.16, delay: 1.0 },
    ],
    []
  );

  const symbolTextures = useMemo(
    () => symbols.map((s) => createSymbolTexture(s.ch, s.color)),
    [symbols]
  );

  useEffect(() => {
    return () => {
      [
        skyTex,
        shadowTex,
        sunGlowTex,
        coverTex,
        leftPageTex,
        rightPageTex,
        blankPageTex,
        woodTex,
        ...symbolTextures,
      ].forEach((tex) => tex.dispose());
    };
  }, [
    skyTex,
    shadowTex,
    sunGlowTex,
    coverTex,
    leftPageTex,
    rightPageTex,
    blankPageTex,
    woodTex,
    symbolTextures,
  ]);

  useFrame(() => {
    // Capture real wall-clock start on the first rendered frame so shader compile
    // never steals time AND any framerate (15fps/30fps/60fps/120fps) stays synced!
    const now = performance.now();
    if (startTimeRef.current === null) {
      startTimeRef.current = now;
      onReady?.();
      return;
    }

    const t = Math.min((now - startTimeRef.current) / 1000, INTRO_DURATION);
    const globalP = THREE.MathUtils.clamp(t / INTRO_DURATION, 0, 1);
    onProgress(globalP);

    // 1. Rising marigold sun + slow golden rays
    if (sunGroupRef.current) {
      const sunE = smoothstep01(t / 2.1);
      sunGroupRef.current.position.y = THREE.MathUtils.lerp(-0.55, 1.85, sunE);
    }
    if (sunGlowRef.current) {
      const gE = smoothstep01(t / 1.9);
      sunGlowRef.current.opacity = 0.55 + gE * 0.35;
    }
    if (raysRef.current) {
      raysRef.current.rotation.z = t * 0.08;
    }

  // Shift the whole notebook so closed state is centered on the stack, then centers the open spread!
    if (notebookRootRef.current) {
      const shiftE = smoothstep01((t - 0.12) / 0.95);
      notebookRootRef.current.position.x = THREE.MathUtils.lerp(-0.62, 0.0, shiftE);
    }

    // 2. Front cover opens smoothly, followed by 2 thin fluttering cream pages!
    if (coverPivotRef.current) {
      const p = smoothstep01((t - 0.1) / 0.92);
      coverPivotRef.current.rotation.z = THREE.MathUtils.lerp(0, Math.PI * 0.96, p);
    }
    if (pageTurn1Ref.current) {
      const p = smoothstep01((t - 0.24) / 0.92);
      pageTurn1Ref.current.rotation.z = THREE.MathUtils.lerp(0, Math.PI * 0.945, p);
    }
    if (pageTurn2Ref.current) {
      const p = smoothstep01((t - 0.36) / 0.9);
      pageTurn2Ref.current.rotation.z = THREE.MathUtils.lerp(0, Math.PI * 0.93, p);
    }

    // 3. Maths symbols lift gracefully in curved arcs off the open ruled pages
    symbols.forEach((s, i) => {
      const mesh = symbolRefs.current[i];
      if (!mesh) return;
      const sp = smoothstep01((t - s.delay) / 1.25);
      const sway = Math.sin(t * 2.4 + i * 1.1) * 0.06 * sp;
      mesh.position.set(s.x + s.drift * sp + sway, 0.92 + s.lift * sp, s.z);
      mesh.rotation.z = sp * (i % 2 === 0 ? 0.18 : -0.18) + sway * 0.5;
      const mat = mesh.material as THREE.MeshBasicMaterial;
      const fadeIn = smoothstep01((t - s.delay) / 0.32);
      const fadeOut = 1 - smoothstep01((t - 2.05) / 0.55);
      mat.opacity = fadeIn * fadeOut * 0.94;
      const sc = 0.28 + sp * 0.26;
      mesh.scale.set(sc, sc, sc);
    });

    // 4. Continuous silky camera glide straight into the open right-hand ruled page
    const camP = smoothstep01(t / INTRO_DURATION);
    cameraCurve.getPoint(camP, camera.position);
    targetCurve.getPoint(camP, lookTargetRef.current);
    camera.lookAt(lookTargetRef.current);

    if (t >= INTRO_DURATION && !doneRef.current) {
      doneRef.current = true;
      onComplete();
    }
  });

  return (
    <>
      <color attach="background" args={["#F5DEC4"]} />
      <fog attach="fog" args={["#F5DEC4", 8.5, 22]} />

      {/* Warm dawn backdrop painted sky plane (fog={false} so painted clouds stay crisp) */}
      <mesh position={[0, 3.6, -12.5]}>
        <planeGeometry args={[34, 13]} />
        <meshBasicMaterial map={skyTex} depthWrite={false} fog={false} />
      </mesh>

      {/* Soft morning lighting */}
      <ambientLight intensity={0.95} color="#FFF4E3" />
      <directionalLight position={[1.5, 4.2, 3.6]} intensity={1.25} color="#FFE4B5" />
      <directionalLight position={[-3.2, 2.5, 1.8]} intensity={0.5} color="#FCE8CC" />

      {/* Rising marigold sun + luminous soft corona + subtle rotating sunbeams */}
      <group ref={sunGroupRef} position={[0.35, -0.45, -8.5]}>
        <mesh position={[0, 0, -0.15]}>
          <planeGeometry args={[9.4, 9.4]} />
          <meshBasicMaterial
            ref={sunGlowRef}
            map={sunGlowTex}
            transparent
            opacity={0.78}
            depthWrite={false}
            fog={false}
          />
        </mesh>
        <group ref={raysRef} position={[0, 0, -0.1]}>
          {Array.from({ length: 12 }).map((_, i) => (
            <mesh key={i} rotation={[0, 0, (i * Math.PI) / 6]}>
              <planeGeometry args={[0.16, 8.2]} />
              <meshBasicMaterial
                color="#FFE09E"
                transparent
                opacity={0.18}
                depthWrite={false}
                fog={false}
              />
            </mesh>
          ))}
        </group>
        <mesh>
          <circleGeometry args={[1.68, 48]} />
          <meshBasicMaterial color="#F5A623" fog={false} />
        </mesh>
      </group>

      {/* Soft drifting translucent dawn cloud wisps */}
      <SoftCloudPlane position={[-4.0, 2.75, -9.6]} scale={[5.8, 2.0, 1]} speed={0.12} opacity={0.86} />
      <SoftCloudPlane position={[4.0, 3.05, -10.2]} scale={[6.4, 2.2, 1]} speed={-0.09} opacity={0.82} />
      <SoftCloudPlane position={[0.1, 3.85, -10.8]} scale={[5.0, 1.7, 1]} speed={0.07} opacity={0.72} />

      {/* Warm wooden school desk */}
      <mesh position={[0, -0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[28, 16]} />
        <meshStandardMaterial map={woodTex} roughness={0.86} metalness={0.02} />
      </mesh>

      {/* Soft grounded contact shadow beneath the book stack */}
      <mesh position={[0.04, 0.002, 0.08]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[4.4, 3.2]} />
        <meshBasicMaterial map={shadowTex} transparent opacity={0.85} depthWrite={false} />
      </mesh>

      {/* Stack of 3 cloth-bound Indian school books (clean inset page blocks) */}
      <ClothBook
        width={2.95}
        height={0.28}
        depth={2.15}
        coverColor="#16305B"
        position={[0, 0.14, 0]}
        rotation={[0, -0.06, 0]}
      />
      <ClothBook
        width={2.75}
        height={0.26}
        depth={2.0}
        coverColor="#9B352F"
        position={[-0.08, 0.41, 0.02]}
        rotation={[0, 0.05, 0]}
      />
      <ClothBook
        width={2.55}
        height={0.24}
        depth={1.88}
        coverColor="#1B3B2B"
        position={[0.04, 0.66, -0.02]}
        rotation={[0, -0.03, 0]}
      />

      {/* Opening Ruled School Notebook resting on top of the stack (auto-centers closed→open) */}
      <group ref={notebookRootRef} position={[-0.62, 0.805, 0]} rotation={[0, -0.04, 0]}>
        {/* Cloth spine */}
        <mesh position={[0, 0.015, 0]}>
          <boxGeometry args={[0.085, 0.065, 1.72]} />
          <meshStandardMaterial color="#061B3A" roughness={0.82} />
        </mesh>

        {/* Right static back board + ruled page block */}
        <mesh position={[0.65, 0.018, 0]}>
          <boxGeometry args={[1.28, 0.038, 1.68]} />
          <meshStandardMaterial color="#061B3A" roughness={0.8} />
        </mesh>
        <mesh position={[0.65, 0.04, 0]}>
          <boxGeometry args={[1.23, 0.014, 1.63]} />
          <meshStandardMaterial color="#F3EBD8" roughness={0.95} />
        </mesh>
        <mesh position={[0.65, 0.049, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[1.23, 1.63]} />
          <meshStandardMaterial map={rightPageTex} roughness={0.94} />
        </mesh>

        {/* Thin fluttering cream page 2 (follows behind page 1) */}
        <group ref={pageTurn2Ref} position={[0, 0.047, 0]}>
          <mesh position={[0.61, 0.004, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[1.2, 1.6]} />
            <meshStandardMaterial map={blankPageTex} side={THREE.DoubleSide} roughness={0.95} />
          </mesh>
        </group>

        {/* Thin fluttering cream page 1 */}
        <group ref={pageTurn1Ref} position={[0, 0.05, 0]}>
          <mesh position={[0.61, 0.004, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[1.21, 1.61]} />
            <meshStandardMaterial map={blankPageTex} side={THREE.DoubleSide} roughness={0.95} />
          </mesh>
        </group>

        {/* Front hinged cloth cover with visiting-card label + left ruled Index page */}
        <group ref={coverPivotRef} position={[0, 0.052, 0]}>
          <mesh position={[0.65, 0.02, 0]}>
            <boxGeometry args={[1.28, 0.036, 1.68]} />
            <meshStandardMaterial color="#061B3A" roughness={0.78} />
          </mesh>
          <mesh position={[0.65, 0.04, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[1.26, 1.66]} />
            <meshStandardMaterial map={coverTex} roughness={0.86} />
          </mesh>
          <mesh position={[0.65, -0.001, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <planeGeometry args={[1.23, 1.62]} />
            <meshStandardMaterial map={leftPageTex} roughness={0.94} />
          </mesh>
        </group>
      </group>

      {/* Maths symbols lifting off the pages */}
      {symbols.map((s, idx) => (
        <mesh
          key={s.ch}
          ref={(el) => {
            symbolRefs.current[idx] = el;
          }}
          position={[s.x, 0.92, s.z]}
        >
          <planeGeometry args={[1, 1]} />
          <meshBasicMaterial
            map={symbolTextures[idx]}
            transparent
            opacity={0}
            depthWrite={false}
            side={THREE.DoubleSide}
          />
        </mesh>
      ))}
    </>
  );
}

export default function NotebookIntro3D({
  onComplete,
  onProgress,
  onReady,
}: {
  onComplete: () => void;
  onProgress: (p: number) => void;
  onReady?: () => void;
}) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [-0.65, 2.5, 6.2], fov: 37, near: 0.1, far: 40 }}
      gl={{ antialias: true, powerPreference: "high-performance", alpha: false }}
      onCreated={({ gl }) => {
        gl.domElement.addEventListener("webglcontextlost", (e) => {
          e.preventDefault();
          onComplete();
        });
      }}
      className="h-full w-full"
    >
      <DawnNotebookScene onComplete={onComplete} onProgress={onProgress} onReady={onReady} />
    </Canvas>
  );
}
