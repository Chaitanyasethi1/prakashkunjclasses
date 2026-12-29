"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function createMiniRuledTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 640;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = "#FBF6EA";
  ctx.fillRect(0, 0, 512, 640);

  // Horizontal blue rules
  ctx.strokeStyle = "#9CBCE0";
  ctx.lineWidth = 2;
  for (let y = 92; y < 620; y += 34) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(512, y);
    ctx.stroke();
  }

  // Red double header rule + vertical margin line
  ctx.strokeStyle = "#C83E37";
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(0, 68);
  ctx.lineTo(512, 68);
  ctx.moveTo(0, 74);
  ctx.lineTo(512, 74);
  ctx.moveTo(64, 0);
  ctx.lineTo(64, 640);
  ctx.stroke();

  // Geometry triangle sketch
  ctx.strokeStyle = "#16305B";
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(116, 250);
  ctx.lineTo(310, 250);
  ctx.lineTo(116, 128);
  ctx.closePath();
  ctx.stroke();

  // Right angle mark
  ctx.strokeStyle = "#C83E37";
  ctx.lineWidth = 2.6;
  ctx.strokeRect(116, 226, 24, 24);

  // Handwritten-style ink lines
  ctx.fillStyle = "#16305B";
  ctx.font = "italic 700 38px Georgia, serif";
  ctx.fillText("a² + b² = c²", 112, 330);
  ctx.font = "600 26px Georgia, serif";
  ctx.fillText("Maths · Science", 112, 412);
  ctx.fillText("Accounts", 112, 452);

  // Teacher's red-pen circle + tick
  ctx.strokeStyle = "#C83E37";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.ellipse(398, 178, 44, 34, -0.2, 0, Math.PI * 2);
  ctx.stroke();
  ctx.lineWidth = 5;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.beginPath();
  ctx.moveTo(376, 180);
  ctx.lineTo(394, 198);
  ctx.lineTo(426, 156);
  ctx.stroke();

  // Small marigold date mark
  ctx.fillStyle = "#E8920C";
  ctx.font = "bold 20px monospace";
  ctx.fillText("PG. 01", 390, 52);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function InteractiveDeskModel({
  pointerRef,
  scrollRef,
}: {
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  scrollRef: React.MutableRefObject<number>;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const pencilRef = useRef<THREE.Group>(null);
  const sunRef = useRef<THREE.Mesh>(null);
  const pageTex = useMemo(() => createMiniRuledTexture(), []);

  useEffect(() => {
    return () => {
      pageTex.dispose();
    };
  }, [pageTex]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const px = pointerRef.current.x;
    const py = pointerRef.current.y;
    const sp = scrollRef.current;

    if (groupRef.current) {
      const targetRotY = -0.26 + px * 0.34 + sp * 0.45;
      const targetRotX = 0.24 - py * 0.2 + sp * 0.22;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetRotY,
        dt * 5.2
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetRotX,
        dt * 5.2
      );
      groupRef.current.position.y = THREE.MathUtils.lerp(
        groupRef.current.position.y,
        -0.06 + sp * 0.24,
        dt * 4.5
      );
    }

    if (pencilRef.current) {
      pencilRef.current.rotation.z = -0.58 + px * 0.14;
    }

    if (sunRef.current) {
      sunRef.current.position.y = 0.92 + sp * 0.42;
    }
  });

  return (
    <>
      <ambientLight intensity={1.0} color="#FFF7E8" />
      <directionalLight position={[3, 4, 4]} intensity={1.25} color="#FFE4B5" />
      <directionalLight position={[-3, 1, 2]} intensity={0.4} color="#DCE8F4" />

      {/* Warm rising marigold sun coin tucked behind the notebook */}
      <mesh ref={sunRef} position={[0.68, 0.72, -1.05]}>
        <circleGeometry args={[0.66, 36]} />
        <meshBasicMaterial color="#FFB000" />
      </mesh>

      <group ref={groupRef} position={[0, -0.06, 0]} rotation={[0.24, -0.26, -0.04]}>
        {/* Underneath green school textbook */}
        <mesh position={[-0.14, -0.14, -0.22]} rotation={[0, 0.08, 0]}>
          <boxGeometry args={[2.35, 0.22, 2.9]} />
          <meshStandardMaterial color="#1F4D3A" roughness={0.85} />
        </mesh>

        {/* Main hardbound ruled notebook (exact logo midnight navy) */}
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[2.16, 0.14, 2.74]} />
          <meshStandardMaterial color="#061B3A" roughness={0.8} />
        </mesh>
        {/* Cream paper edges */}
        <mesh position={[0.04, 0.015, 0]}>
          <boxGeometry args={[2.06, 0.11, 2.66]} />
          <meshStandardMaterial color="#F2E8D1" roughness={0.95} />
        </mesh>
        {/* Top ruled page */}
        <mesh position={[0.02, 0.078, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[2.06, 2.64]} />
          <meshStandardMaterial map={pageTex} roughness={0.94} />
        </mesh>
        {/* Signature logo-blue ribbon bookmark (#0078D7) */}
        <mesh position={[-0.25, 0.072, 1.44]}>
          <boxGeometry args={[0.09, 0.012, 0.5]} />
          <meshStandardMaterial color="#0078D7" roughness={0.82} />
        </mesh>

        {/* Classic wooden hexagonal pencil resting diagonally on page */}
        <group ref={pencilRef} position={[0.62, 0.135, 0.35]} rotation={[Math.PI / 2, 0, -0.58]}>
          {/* Body (marigold yellow pencil) */}
          <mesh>
            <cylinderGeometry args={[0.055, 0.055, 1.78, 6]} />
            <meshStandardMaterial color="#E8920C" roughness={0.6} />
          </mesh>
          {/* Wooden cone */}
          <mesh position={[0, -0.99, 0]} rotation={[Math.PI, 0, 0]}>
            <coneGeometry args={[0.055, 0.2, 12]} />
            <meshStandardMaterial color="#DEC095" roughness={0.85} />
          </mesh>
          {/* Graphite tip */}
          <mesh position={[0, -1.08, 0]} rotation={[Math.PI, 0, 0]}>
            <coneGeometry args={[0.018, 0.06, 10]} />
            <meshStandardMaterial color="#232B35" roughness={0.6} />
          </mesh>
          {/* Metal ferrule */}
          <mesh position={[0, 0.92, 0]}>
            <cylinderGeometry args={[0.057, 0.057, 0.12, 12]} />
            <meshStandardMaterial color="#B8A98A" roughness={0.4} metalness={0.5} />
          </mesh>
          {/* Pink rubber eraser */}
          <mesh position={[0, 1.02, 0]}>
            <cylinderGeometry args={[0.052, 0.052, 0.1, 12]} />
            <meshStandardMaterial color="#C83E37" roughness={0.9} />
          </mesh>
        </group>
      </group>
    </>
  );
}

export default function HeroNotebookAccent3D() {
  const pointerRef = useRef({ x: 0, y: 0 });
  const scrollRef = useRef(0);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    const onScroll = () => {
      const max = Math.max(window.innerHeight * 0.9, 1);
      scrollRef.current = Math.min(Math.max(window.scrollY / max, 0), 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 2.55, 4.95], fov: 35, near: 0.1, far: 30 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      className="h-full w-full"
    >
      <InteractiveDeskModel pointerRef={pointerRef} scrollRef={scrollRef} />
    </Canvas>
  );
}
