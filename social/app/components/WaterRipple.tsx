"use client";

import React, { useRef, useEffect, useState, useCallback } from "react";

export interface WaterRippleImage {
  src: string;
  alt?: string;
}

export interface WaterRippleProps {
  image?: WaterRippleImage;
  hoverEffectEnabled?: boolean;
  hoverRippleRadius?: number;
  frameRate?: number;
  borderRadius?: number | string;
  style?: React.CSSProperties;
  className?: string;
  damping?: number;
  clickToRipple?: boolean;
  clickRippleRadius?: number;
  clickRippleStrength?: number;
  globalEvents?: boolean;
}

const defaultImage: WaterRippleImage = {
  src: "/dreamframe-hero.jpg",
  alt: "Fest Background Ambient",
};

export default function WaterRipple({
  image = defaultImage,
  hoverEffectEnabled = true,
  hoverRippleRadius = 3,
  frameRate = 30,
  borderRadius = 0,
  style,
  className = "",
  damping = 4,
  clickToRipple = true,
  clickRippleRadius = 5,
  clickRippleStrength = 640,
  globalEvents = true,
}: WaterRippleProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const animationFrameId = useRef<number | null>(null);
  const lastFrameTimeRef = useRef<number>(0);
  const [size, setSize] = useState<{ width: number; height: number }>({
    width: 640,
    height: 360,
  });

  const rippleDataRef = useRef<{
    width?: number;
    height?: number;
    halfWidth?: number;
    halfHeight?: number;
    oldIdx?: number;
    newIdx?: number;
    mapIdx?: number;
    rippleMap?: Int32Array;
    lastMap?: Int32Array;
    texture?: ImageData;
    ripple?: ImageData;
  }>({});

  const initializeRipple = useCallback(
    (canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D, img: HTMLImageElement) => {
      const width = canvas.width;
      const height = canvas.height;
      const halfWidth = width >> 1;
      const halfHeight = height >> 1;
      const bufferSize = width * (height + 2) * 2;
      const oldIdx = width;
      const newIdx = width * (height + 3);

      const imgAspect = (img.naturalWidth || img.width) / (img.naturalHeight || img.height);
      const canvasAspect = width / height;
      let drawWidth: number;
      let drawHeight: number;
      let drawX: number;
      let drawY: number;

      if (imgAspect > canvasAspect) {
        drawHeight = height;
        drawWidth = height * imgAspect;
        drawX = (width - drawWidth) / 2;
        drawY = 0;
      } else {
        drawWidth = width;
        drawHeight = width / imgAspect;
        drawX = 0;
        drawY = (height - drawHeight) / 2;
      }

      ctx.clearRect(0, 0, width, height);
      ctx.drawImage(img, drawX, drawY, drawWidth, drawHeight);

      const texture = ctx.getImageData(0, 0, width, height);
      const ripple = ctx.getImageData(0, 0, width, height);
      const rippleMap = new Int32Array(bufferSize);
      const lastMap = new Int32Array(width * height);

      rippleDataRef.current = {
        width,
        height,
        halfWidth,
        halfHeight,
        oldIdx,
        newIdx,
        rippleMap,
        lastMap,
        texture,
        ripple,
        mapIdx: oldIdx,
      };
    },
    []
  );

  const dropAt = useCallback(
    (dx: number, dy: number, radius: number, strength: number) => {
      const data = rippleDataRef.current;
      if (!data.rippleMap || !data.width || !data.height || data.oldIdx === undefined) return;
      const { width, height, rippleMap, oldIdx } = data;

      const floorDx = Math.floor(dx);
      const floorDy = Math.floor(dy);

      for (let j = floorDy - radius; j < floorDy + radius; j++) {
        for (let k = floorDx - radius; k < floorDx + radius; k++) {
          if (j >= 0 && j < height && k >= 0 && k < width) {
            rippleMap[oldIdx + j * width + k] += strength;
          }
        }
      }
    },
    []
  );

  const newFrame = useCallback(() => {
    const data = rippleDataRef.current;
    if (
      !data.rippleMap ||
      !data.lastMap ||
      !data.texture ||
      !data.ripple ||
      !data.width ||
      !data.height ||
      data.oldIdx === undefined ||
      data.newIdx === undefined
    ) {
      return;
    }

    const { width, height, halfWidth = 0, halfHeight = 0, rippleMap, lastMap, texture, ripple } = data;
    const temp = data.oldIdx;
    data.oldIdx = data.newIdx;
    data.newIdx = temp;

    let i = 0;
    data.mapIdx = data.oldIdx;

    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        let rippleData =
          (rippleMap[data.mapIdx - width] +
            rippleMap[data.mapIdx + width] +
            rippleMap[data.mapIdx - 1] +
            rippleMap[data.mapIdx + 1]) >>
          1;

        rippleData -= rippleMap[data.newIdx + i];
        if (damping > 0) rippleData -= rippleData >> damping;
        rippleMap[data.newIdx + i] = rippleData;

        rippleData = 1024 - rippleData;
        const oldData = lastMap[i];
        lastMap[i] = rippleData;

        if (oldData !== rippleData) {
          let a = Math.floor(((x - halfWidth) * rippleData) / 1024) + halfWidth;
          let b = Math.floor(((y - halfHeight) * rippleData) / 1024) + halfHeight;

          if (a < 0) a = 0;
          if (a >= width) a = width - 1;
          if (b < 0) b = 0;
          if (b >= height) b = height - 1;

          const newPixel = (a + b * width) * 4;
          const curPixel = i * 4;

          ripple.data[curPixel] = texture.data[newPixel];
          ripple.data[curPixel + 1] = texture.data[newPixel + 1];
          ripple.data[curPixel + 2] = texture.data[newPixel + 2];
        }

        data.mapIdx++;
        i++;
      }
    }
  }, [damping]);

  const run = useCallback(() => {
    if (!canvasRef.current || !rippleDataRef.current.ripple) return;
    const ctx = canvasRef.current.getContext("2d");
    if (!ctx) return;
    newFrame();
    ctx.putImageData(rippleDataRef.current.ripple, 0, 0);
  }, [newFrame]);

  // Window resize observer to adapt canvas internal simulation resolution
  useEffect(() => {
    const updateSize = () => {
      const w = window.innerWidth || 640;
      const h = window.innerHeight || 360;
      // High-performance downsampled grid (e.g. max ~480px width) keeps 60fps silky smooth
      const maxDim = 480;
      const aspect = w / h;
      let simW = maxDim;
      let simH = Math.round(maxDim / aspect);
      if (simH > maxDim) {
        simH = maxDim;
        simW = Math.round(maxDim * aspect);
      }
      setSize({ width: Math.max(240, simW), height: Math.max(160, simH) });
    };

    updateSize();
    window.addEventListener("resize", updateSize, { passive: true });
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  // Set up image and animation loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    canvas.width = size.width;
    canvas.height = size.height;

    const img = new Image();
    img.crossOrigin = "anonymous";

    const setupRipple = () => {
      const frameInterval = 1000 / frameRate;
      initializeRipple(canvas, ctx, img);

      const animate = (timestamp: number) => {
        if (timestamp - lastFrameTimeRef.current >= frameInterval) {
          lastFrameTimeRef.current = timestamp;
          run();
        }
        animationFrameId.current = requestAnimationFrame(animate);
      };

      lastFrameTimeRef.current = performance.now();
      animationFrameId.current = requestAnimationFrame(animate);
    };

    img.onload = setupRipple;
    img.onerror = () => {
      // Fallback elegant gradient if image fails
      const grad = ctx.createLinearGradient(0, 0, size.width, size.height);
      grad.addColorStop(0, "#111426");
      grad.addColorStop(0.5, "#252448");
      grad.addColorStop(1, "#0b0c16");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, size.width, size.height);
      setupRipple();
    };

    img.src = image.src;

    return () => {
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
    };
  }, [size, image.src, initializeRipple, run, frameRate]);

  // Global cursor / pointer event listeners across the entire screen
  useEffect(() => {
    if (!globalEvents) return;

    let lastMoveTime = 0;

    const handlePointerMove = (e: MouseEvent | TouchEvent) => {
      if (!hoverEffectEnabled || !canvasRef.current) return;
      const now = Date.now();
      if (now - lastMoveTime < 40) return; // throttle move ripples for natural water dispersion
      lastMoveTime = now;

      const clientX = "touches" in e ? e.touches[0]?.clientX : e.clientX;
      const clientY = "touches" in e ? e.touches[0]?.clientY : e.clientY;
      if (clientX === undefined || clientY === undefined) return;

      const rect = canvasRef.current.getBoundingClientRect();
      const x = ((clientX - rect.left) / rect.width) * size.width;
      const y = ((clientY - rect.top) / rect.height) * size.height;

      dropAt(x, y, hoverRippleRadius, 128);
    };

    const handlePointerDown = (e: MouseEvent | TouchEvent) => {
      if (!clickToRipple || !canvasRef.current) return;
      const clientX = "touches" in e ? e.touches[0]?.clientX : e.clientX;
      const clientY = "touches" in e ? e.touches[0]?.clientY : e.clientY;
      if (clientX === undefined || clientY === undefined) return;

      const rect = canvasRef.current.getBoundingClientRect();
      const x = ((clientX - rect.left) / rect.width) * size.width;
      const y = ((clientY - rect.top) / rect.height) * size.height;

      dropAt(x, y, clickRippleRadius, clickRippleStrength);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerdown", handlePointerDown, { passive: true });

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [
    globalEvents,
    hoverEffectEnabled,
    clickToRipple,
    hoverRippleRadius,
    clickRippleRadius,
    clickRippleStrength,
    size,
    dropAt,
  ]);

  return (
    <div
      ref={containerRef}
      style={{
        ...style,
        width: "100%",
        height: "100%",
        position: "relative",
        overflow: "hidden",
        borderRadius,
      }}
      className={className}
    >
      <canvas
        ref={canvasRef}
        width={size.width}
        height={size.height}
        style={{
          width: "100%",
          height: "100%",
          display: "block",
          objectFit: "cover",
          borderRadius,
        }}
        aria-label={image.alt || "Water Ripple Canvas"}
      />
    </div>
  );
}
