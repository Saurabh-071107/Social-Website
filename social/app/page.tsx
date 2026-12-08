"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { navigateWithTransition } from "./components/PageTransition";
import PaymentModal from "./components/PaymentModal";
import SiteHeader from "./components/SiteHeader";

const TOTAL_FRAMES = 1000;
const FRAME_BASE_PATH = "/frames/frame_";

// Persistent module-level frame cache so returning to Home is instantaneous with ZERO blank screen
const globalFrameCache: (HTMLImageElement | null)[] = new Array(TOTAL_FRAMES + 1).fill(null);
const globalLoadedMap: boolean[] = new Array(TOTAL_FRAMES + 1).fill(false);

export default function SouhardyaHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Animation & Frame tracking refs backed by persistent module cache
  const imagesRef = useRef<(HTMLImageElement | null)[]>(globalFrameCache);
  const loadedMapRef = useRef<boolean[]>(globalLoadedMap);
  const currentFrameRef = useRef<number>(1);
  const targetFrameRef = useRef<number>(1);
  const rafIdRef = useRef<number | null>(null);
  const isReducedMotionRef = useRef<boolean>(false);
  const lastDrawnFrameRef = useRef<number>(-1);

  // Storytelling scroll stage (1: frames 1–150 College Intro; 2: frames 151+ Soci-o-thon & Nirmaan)
  const lastStageRef = useRef<number>(1);
  const [frameStage, setFrameStage] = useState<number>(1);

  // UI state
  const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false);

  // Respect user reduced-motion preference
  useEffect(() => {
    if (typeof window === "undefined") return;
    const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
    isReducedMotionRef.current = mql.matches;
    const handleMql = (e: MediaQueryListEvent) => {
      isReducedMotionRef.current = e.matches;
    };
    mql.addEventListener("change", handleMql);
    return () => mql.removeEventListener("change", handleMql);
  }, []);

  const navigateToSociothon = useCallback(() => {
    navigateWithTransition("/sociothon");
  }, []);

  const navigateToNirmaan = useCallback(() => {
    navigateWithTransition("/nirmaan");
  }, []);

  // ---------------------------------------------------------------------------
  // Water Ripple Simulation (Hugo Elias 2-Buffer Wave Equation from Framer)
  // ---------------------------------------------------------------------------
  const simCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const simCtxRef = useRef<CanvasRenderingContext2D | null>(null);
  const rippleDataRef = useRef<{
    width: number;
    height: number;
    halfWidth: number;
    halfHeight: number;
    oldIdx: number;
    newIdx: number;
    mapIdx: number;
    rippleMap: Int32Array | null;
    lastMap: Int32Array | null;
    texture: ImageData | null;
    textureUint32: Uint32Array | null;
    ripple: ImageData | null;
    rippleUint32: Uint32Array | null;
    lastDrawnImage: HTMLImageElement | null;
  }>({
    width: 0,
    height: 0,
    halfWidth: 0,
    halfHeight: 0,
    oldIdx: 0,
    newIdx: 0,
    mapIdx: 0,
    rippleMap: null,
    lastMap: null,
    texture: null,
    textureUint32: null,
    ripple: null,
    rippleUint32: null,
    lastDrawnImage: null,
  });
  const hasActiveRipplesRef = useRef<boolean>(false);
  const mouseTrailRef = useRef<{ x: number; y: number; time: number }[]>([]);

  const initRippleBuffers = useCallback(() => {
    if (typeof window === "undefined") return;
    const aspect = window.innerWidth / Math.max(1, window.innerHeight);
    const simW = 480;
    const simH = Math.max(160, Math.round(480 / aspect));
    const halfWidth = simW >> 1;
    const halfHeight = simH >> 1;
    const bufferSize = simW * (simH + 2) * 2;
    const oldIdx = simW;
    const newIdx = simW * (simH + 3);

    if (!simCanvasRef.current) {
      simCanvasRef.current = document.createElement("canvas");
    }
    simCanvasRef.current.width = simW;
    simCanvasRef.current.height = simH;
    simCtxRef.current = simCanvasRef.current.getContext("2d", { willReadFrequently: true });

    const rippleMap = new Int32Array(bufferSize);
    const lastMap = new Int32Array(simW * simH);
    const ripple = simCtxRef.current ? simCtxRef.current.createImageData(simW, simH) : null;
    const rippleUint32 = ripple ? new Uint32Array(ripple.data.buffer) : null;

    rippleDataRef.current = {
      width: simW,
      height: simH,
      halfWidth,
      halfHeight,
      oldIdx,
      newIdx,
      mapIdx: oldIdx,
      rippleMap,
      lastMap,
      texture: null,
      textureUint32: null,
      ripple,
      rippleUint32,
      lastDrawnImage: null,
    };
  }, []);

  const dropAt = useCallback((screenX: number, screenY: number, radius: number, strength: number) => {
    const data = rippleDataRef.current;
    if (!data.rippleMap) return;
    const { width, height, rippleMap, oldIdx } = data;
    const dx = Math.floor((screenX / window.innerWidth) * width);
    const dy = Math.floor((screenY / window.innerHeight) * height);
    for (let j = dy - radius; j < dy + radius; j++) {
      for (let k = dx - radius; k < dx + radius; k++) {
        if (j >= 0 && j < height && k >= 0 && k < width) {
          rippleMap[oldIdx + j * width + k] += strength;
        }
      }
    }
    hasActiveRipplesRef.current = true;
  }, []);

  const updateTexture = useCallback((img: HTMLImageElement) => {
    const data = rippleDataRef.current;
    if (!data.width || !data.height || !simCanvasRef.current || !simCtxRef.current) return;
    if (data.lastDrawnImage === img && data.texture) return;

    const simCtx = simCtxRef.current;
    const { width, height } = data;

    const imgW = img.naturalWidth || 1280;
    const imgH = img.naturalHeight || 720;
    const imgRatio = imgW / imgH;
    const canvasRatio = width / height;

    let drawW = width;
    let drawH = height;
    let drawX = 0;
    let drawY = 0;

    if (canvasRatio > imgRatio) {
      drawW = width;
      drawH = width / imgRatio;
      drawY = (height - drawH) / 2;
    } else {
      drawH = height;
      drawW = height * imgRatio;
      drawX = (width - drawW) / 2;
    }

    simCtx.clearRect(0, 0, width, height);
    simCtx.drawImage(img, drawX, drawY, drawW, drawH);

    data.texture = simCtx.getImageData(0, 0, width, height);
    data.textureUint32 = new Uint32Array(data.texture.data.buffer);
    data.lastDrawnImage = img;

    // Immediately copy new frame pixels into rippleUint32 to prevent old frame ghosting
    if (data.rippleUint32 && data.textureUint32) {
      data.rippleUint32.set(data.textureUint32);
    }
  }, []);

  const newFrame = useCallback(() => {
    const data = rippleDataRef.current;
    if (!data.rippleMap || !data.textureUint32 || !data.rippleUint32) {
      return false;
    }
    const { width, height, halfWidth, halfHeight, rippleMap, textureUint32, rippleUint32 } = data;
    const temp = data.oldIdx;
    data.oldIdx = data.newIdx;
    data.newIdx = temp;
    let i = 0;
    data.mapIdx = data.oldIdx;
    let maxDistortion = 0;

    const damping = 5;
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

        const absVal = Math.abs(rippleData);
        if (absVal > maxDistortion) maxDistortion = absVal;

        rippleData = 1024 - rippleData;

        let a = Math.floor(((x - halfWidth) * rippleData) / 1024) + halfWidth;
        let b = Math.floor(((y - halfHeight) * rippleData) / 1024) + halfHeight;
        if (a < 0) a = 0;
        else if (a >= width) a = width - 1;
        if (b < 0) b = 0;
        else if (b >= height) b = height - 1;

        // Always sample the current active frame's texture for all pixels
        rippleUint32[i] = textureUint32[a + b * width];
        data.mapIdx++;
        i++;
      }
    }

    return maxDistortion > 1;
  }, []);

  // ---------------------------------------------------------------------------
  // Canvas Draw Function: Responsive, Retina-ready, "Cover" aspect ratio
  // ---------------------------------------------------------------------------
  const drawFrame = useCallback((frameIndex: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const rounded = Math.max(1, Math.min(TOTAL_FRAMES, Math.round(frameIndex)));

    // Find best available loaded frame (nearest neighbor fallback prevents flicker)
    let imgToDraw = imagesRef.current[rounded];
    if (!imgToDraw || !imgToDraw.complete || imgToDraw.naturalWidth === 0) {
      let nearestIdx = -1;
      let minDistance = Infinity;
      for (let i = 1; i <= TOTAL_FRAMES; i++) {
        if (loadedMapRef.current[i] && imagesRef.current[i]?.complete && (imagesRef.current[i]?.naturalWidth ?? 0) > 0) {
          const dist = Math.abs(i - rounded);
          if (dist < minDistance) {
            minDistance = dist;
            nearestIdx = i;
          }
        }
      }
      if (nearestIdx !== -1) {
        imgToDraw = imagesRef.current[nearestIdx];
      }
    }

    if (!imgToDraw || !imgToDraw.complete || imgToDraw.naturalWidth === 0) {
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const displayWidth = window.innerWidth;
    const displayHeight = window.innerHeight;

    const targetCanvasW = Math.floor(displayWidth * dpr);
    const targetCanvasH = Math.floor(displayHeight * dpr);

    if (canvas.width !== targetCanvasW || canvas.height !== targetCanvasH) {
      canvas.width = targetCanvasW;
      canvas.height = targetCanvasH;
    }

    ctx.save();
    ctx.scale(dpr, dpr);

    // Compute 'cover' fit calculations
    const imgW = imgToDraw.naturalWidth || 1280;
    const imgH = imgToDraw.naturalHeight || 720;
    const imgRatio = imgW / imgH;
    const canvasRatio = displayWidth / displayHeight;

    let renderW = displayWidth;
    let renderH = displayHeight;
    let offsetX = 0;
    let offsetY = 0;

    if (canvasRatio > imgRatio) {
      renderW = displayWidth;
      renderH = displayWidth / imgRatio;
      offsetY = (displayHeight - renderH) / 2;
    } else {
      renderH = displayHeight;
      renderW = displayHeight * imgRatio;
      offsetX = (displayWidth - renderW) / 2;
    }

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";

    // Check if user is actively scrubbing scroll frames
    const isActivelyScrolling = Math.abs(targetFrameRef.current - currentFrameRef.current) > 0.05;

    // Crisp native resolution direct draw (keeps frame 100% sharp at all times)
    ctx.drawImage(imgToDraw, offsetX, offsetY, renderW, renderH);

    // If water ripples are active and NOT actively scrubbing frames, blend liquid refraction overlay
    if (hasActiveRipplesRef.current && !isActivelyScrolling && simCanvasRef.current && simCtxRef.current) {
      updateTexture(imgToDraw);
      const stillActive = newFrame();
      hasActiveRipplesRef.current = stillActive;

      const simCanvas = simCanvasRef.current;
      const simCtx = simCtxRef.current;
      const rippleData = rippleDataRef.current;
      if (rippleData.ripple) {
        simCtx.putImageData(rippleData.ripple, 0, 0);
        ctx.save();
        ctx.globalAlpha = 0.6;
        ctx.drawImage(simCanvas, 0, 0, displayWidth, displayHeight);
        ctx.restore();
      }
    }

    // Render subtle mouse trail droplet particles (from Framer component)
    if (mouseTrailRef.current.length > 0) {
      const now = Date.now();
      ctx.save();
      ctx.globalCompositeOperation = "source-over";
      mouseTrailRef.current.forEach((trail, index) => {
        const age = now - trail.time;
        const maxAge = 500;
        if (age < maxAge) {
          const alpha = 1 - age / maxAge;
          const radius = 3 + index * 0.5;
          ctx.globalAlpha = alpha * 0.35;
          ctx.fillStyle = "#ffffff";
          ctx.beginPath();
          ctx.arc(trail.x, trail.y, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      });
      ctx.restore();
      mouseTrailRef.current = mouseTrailRef.current.filter((t) => now - t.time < 500);
    }

    ctx.restore();
    lastDrawnFrameRef.current = rounded;
  }, [newFrame, updateTexture]);

  // ---------------------------------------------------------------------------
  // Progressive Preloading Engine for 1000 High-Quality Frames
  // ---------------------------------------------------------------------------
  useEffect(() => {
    isReducedMotionRef.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const loadSingleFrame = (index: number): Promise<void> => {
      return new Promise((resolve) => {
        if (imagesRef.current[index]) {
          resolve();
          return;
        }
        const img = new Image();
        const formatted = String(index).padStart(4, "0");
        img.src = `${FRAME_BASE_PATH}${formatted}.jpg`;
        img.onload = () => {
          imagesRef.current[index] = img;
          loadedMapRef.current[index] = true;
          if (index === 1 || Math.round(currentFrameRef.current) === index) {
            drawFrame(currentFrameRef.current);
          }
          resolve();
        };
        img.onerror = () => {
          resolve();
        };
      });
    };

    // Stage 1: Priority load Frame 1
    loadSingleFrame(1).then(() => {
      // Stage 2: Keyframes
      const keyframes: number[] = [];
      for (let i = 1; i <= TOTAL_FRAMES; i += 16) {
        if (i !== 1) keyframes.push(i);
      }
      keyframes.push(TOTAL_FRAMES);

      const KEYFRAME_BATCH = 8;
      const loadKeyframeBatch = (startIdx: number) => {
        if (startIdx >= keyframes.length) {
          // Stage 3: Progressive queue
          const queue: number[] = [];
          for (let i = 1; i <= TOTAL_FRAMES; i++) {
            if (!loadedMapRef.current[i]) {
              queue.push(i);
            }
          }

          const BATCH_SIZE = 8;
          const loadNextBatch = () => {
            if (queue.length === 0) return;
            const batch = queue.splice(0, BATCH_SIZE);
            Promise.all(batch.map((idx) => loadSingleFrame(idx))).then(() => {
              if (typeof window.requestIdleCallback === "function") {
                window.requestIdleCallback(loadNextBatch);
              } else {
                setTimeout(loadNextBatch, 16);
              }
            });
          };
          loadNextBatch();
          return;
        }

        const currentBatch = keyframes.slice(startIdx, startIdx + KEYFRAME_BATCH);
        Promise.all(currentBatch.map((idx) => loadSingleFrame(idx))).then(() => {
          loadKeyframeBatch(startIdx + KEYFRAME_BATCH);
        });
      };

      loadKeyframeBatch(0);
    });
  }, [drawFrame]);

  // ---------------------------------------------------------------------------
  // Reset Scroll and Frame Position on Mount
  // ---------------------------------------------------------------------------
  useEffect(() => {
    if (typeof window !== "undefined" && window.scrollY !== 0) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
    targetFrameRef.current = 1;
    currentFrameRef.current = 1;
    lastDrawnFrameRef.current = -1;
    lastStageRef.current = 1;
    drawFrame(1);
  }, [drawFrame]);

  // ---------------------------------------------------------------------------
  // Scroll Calculation & Persistent Animation Loop
  // ---------------------------------------------------------------------------
  useEffect(() => {
    const handleScroll = () => {
      // Clear lingering ripples on scroll to ensure sequence frames never tear
      if (rippleDataRef.current.rippleMap) {
        rippleDataRef.current.rippleMap.fill(0);
      }
      hasActiveRipplesRef.current = false;

      const container = containerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const scrollableDist = container.scrollHeight - window.innerHeight;

      if (scrollableDist <= 0) {
        targetFrameRef.current = 1;
        return;
      }

      const progress = Math.max(0, Math.min(1, -rect.top / scrollableDist));
      targetFrameRef.current = 1 + progress * (TOTAL_FRAMES - 1);

      if (isReducedMotionRef.current) {
        currentFrameRef.current = targetFrameRef.current;
        drawFrame(currentFrameRef.current);
        const activeStage =
          currentFrameRef.current <= 150
            ? 1
            : currentFrameRef.current <= 450
            ? 2
            : currentFrameRef.current <= 650
            ? 3
            : 4;
        if (activeStage !== lastStageRef.current) {
          lastStageRef.current = activeStage;
          setFrameStage(activeStage);
        }
      }
    };

    const tick = () => {
      let needsDraw = false;

      if (!isReducedMotionRef.current) {
        const diff = targetFrameRef.current - currentFrameRef.current;
        if (Math.abs(diff) > 0.005) {
          currentFrameRef.current += diff * 0.12;
          needsDraw = true;
          // While actively interpolating frames, keep ripples paused
          hasActiveRipplesRef.current = false;
        }
      }

      // Keep rendering while ripples are actively propagating or trail droplets exist
      if (hasActiveRipplesRef.current || mouseTrailRef.current.length > 0) {
        needsDraw = true;
      }

      if (needsDraw) {
        drawFrame(currentFrameRef.current);
      }

      const activeStage =
        currentFrameRef.current <= 150
          ? 1
          : currentFrameRef.current <= 450
          ? 2
          : currentFrameRef.current <= 650
          ? 3
          : 4;
      if (activeStage !== lastStageRef.current) {
        lastStageRef.current = activeStage;
        setFrameStage(activeStage);
      }

      rafIdRef.current = requestAnimationFrame(tick);
    };

    // Initialize simulation buffer
    initRippleBuffers();

    // Pointer & Touch handlers for interactive water ripples
    const handlePointerMove = (e: MouseEvent | TouchEvent) => {
      const clientX = "touches" in e ? e.touches[0]?.clientX : e.clientX;
      const clientY = "touches" in e ? e.touches[0]?.clientY : e.clientY;
      if (clientX === undefined || clientY === undefined) return;

      mouseTrailRef.current.push({ x: clientX, y: clientY, time: Date.now() });
      if (mouseTrailRef.current.length > 8) {
        mouseTrailRef.current.shift();
      }

      // Gentle wave on cursor movement
      dropAt(clientX, clientY, 3, 128);
    };

    const handlePointerDown = (e: MouseEvent | TouchEvent) => {
      const clientX = "touches" in e ? e.touches[0]?.clientX : e.clientX;
      const clientY = "touches" in e ? e.touches[0]?.clientY : e.clientY;
      if (clientX === undefined || clientY === undefined) return;

      // Stronger splash wave on click/tap
      dropAt(clientX, clientY, 6, 512);
    };

    const handleResize = () => {
      initRippleBuffers();
      handleScroll();
      drawFrame(currentFrameRef.current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });
    window.addEventListener("mousemove", handlePointerMove, { passive: true });
    window.addEventListener("mousedown", handlePointerDown, { passive: true });
    window.addEventListener("touchmove", handlePointerMove, { passive: true });
    window.addEventListener("touchstart", handlePointerDown, { passive: true });

    handleScroll();
    rafIdRef.current = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handlePointerMove);
      window.removeEventListener("mousedown", handlePointerDown);
      window.removeEventListener("touchmove", handlePointerMove);
      window.removeEventListener("touchstart", handlePointerDown);
      if (rafIdRef.current) {
        cancelAnimationFrame(rafIdRef.current);
      }
    };
  }, [drawFrame, dropAt, initRippleBuffers]);

  return (
    <div ref={containerRef} id="home" className="relative h-[600vh] bg-black">
      {/* PINNED FULL-SCREEN HERO VIEWPORT */}
      <div
        className="fixed inset-0 h-screen w-full overflow-hidden flex flex-col justify-between select-none z-10"
      >
        {/* Instant Initial Frame 1 Poster behind Canvas prevents any blank flash */}
        <img
          src="/frames/frame_0001.jpg"
          alt="Souhardya 2026 Background"
          className="absolute inset-0 w-full h-full object-cover pointer-events-none z-0"
        />

        {/* CINEMATIC CANVAS IMAGE SEQUENCE (1,000 HIGH-QUALITY FRAMES) */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full pointer-events-none z-0"
        />

        {/* ATMOSPHERIC SHADOW / CONTRAST GRADIENT */}
        <div
          className="absolute inset-0 pointer-events-none z-[1]"
          style={{
            background:
              "linear-gradient(90deg, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.72) 18%, rgba(0,0,0,0.45) 30%, rgba(0,0,0,0.18) 42%, rgba(0,0,0,0.04) 50%, transparent 60%)",
          }}
        />

        {/* Soft radial atmospheric shadow hugging the headline area */}
        <div
          className="absolute top-1/2 left-0 -translate-y-1/2 w-[55vw] h-[75vh] pointer-events-none z-[1]"
          style={{
            background:
              "radial-gradient(ellipse 70% 65% at 20% 45%, rgba(0, 0, 0, 0.75) 0%, rgba(0, 0, 0, 0.4) 45%, rgba(0, 0, 0, 0.1) 70%, transparent 100%)",
          }}
        />

        {/* Subtle bottom shadow giving SOUHARDYA grounding and depth */}
        <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-black/80 via-black/40 to-transparent pointer-events-none z-[1]" />

        {/* TOP NAVIGATION: Standardized SiteHeader Across All Routes */}
        <SiteHeader
          currentRoute="/"
          onRegisterClick={() => setIsRegisterModalOpen(true)}
          className="!px-6 sm:!px-10 lg:!px-14 !pt-6 sm:!pt-8"
        />

        {/* HERO LEFT CONTENT */}
        <div className="relative z-20 flex-1 w-full px-6 sm:px-10 lg:px-14 flex items-center justify-start">
          <div className="w-full max-w-md sm:max-w-lg lg:max-w-xl py-4 relative min-h-[300px] flex items-center">
            
            {/* STAGE 1: Frames 1 to 150 (College Name & Short Note) */}
            <div
              className={`w-full flex flex-col items-start text-left transition-all duration-700 ease-out ${
                frameStage === 1
                  ? "opacity-100 translate-y-0 relative z-10 pointer-events-auto"
                  : "opacity-0 -translate-y-4 absolute inset-0 pointer-events-none"
              }`}
            >
              {/* Eyebrow Label */}
              <p className="text-[13px] sm:text-[14px] font-semibold tracking-[0.22em] uppercase text-zinc-200 mb-2.5 drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
                Jais, Amethi · Established by Act of Parliament
              </p>

              {/* College Name Headline */}
              <h1 className="text-[clamp(2.75rem,5.5vw,4.5rem)] font-extrabold tracking-tight leading-[1.04] mb-4 text-balance">
                <span className="bg-gradient-to-br from-white via-[#f8f7ff] to-[#ddd6fe] bg-clip-text text-transparent drop-shadow-[0_4px_16px_rgba(0,0,0,0.9)] drop-shadow-[0_0_30px_rgba(216,180,254,0.35)]">
                  Rajiv Gandhi Institute of Petroleum Technology
                </span>
              </h1>

              {/* College Short Note at 16-18px */}
              <p className="text-[16px] sm:text-[18px] font-normal leading-[1.7] text-zinc-200/95 max-w-xl drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
                An Institute of National Importance under the Ministry of Petroleum &amp;
                Natural Gas, Government of India. Driving pioneering research, energy
                innovation, and grassroots community impact through its student-led Social Services Council.
              </p>
            </div>

            {/* STAGE 2: Frames 151 to 450 (SOCI-O-THON 2026) */}
            <div
              className={`w-full flex flex-col items-start text-left transition-all duration-700 ease-out ${
                frameStage === 2
                  ? "opacity-100 translate-y-0 relative z-10 pointer-events-auto"
                  : "opacity-0 translate-y-4 absolute inset-0 pointer-events-none"
              }`}
            >
              {/* Eyebrow Label */}
              <p className="text-[14px] sm:text-[15px] font-bold tracking-[0.24em] uppercase text-zinc-100 mb-2.5 drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
                Together for Social Good · Teams of 1–4
              </p>

              {/* Headline - Directly clickable to trigger seamless blackout navigation */}
              <h1
                onClick={navigateToSociothon}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    navigateToSociothon();
                  }
                }}
                className="group cursor-pointer text-[clamp(3.85rem,7.5vw,6.5rem)] font-black tracking-tight leading-[0.98] mb-4 text-balance select-none transition-transform duration-300 hover:scale-[1.01] active:scale-[0.99] focus:outline-none"
                title="Click to enter SOCI-O-THON 2026 Experience"
              >
                <span className="bg-gradient-to-br from-white via-[#fbf7ff] to-[#ddd6fe] bg-clip-text text-transparent drop-shadow-[0_4px_18px_rgba(0,0,0,0.95)] drop-shadow-[0_0_35px_rgba(216,180,254,0.45)] group-hover:from-white group-hover:to-amber-200 transition-all duration-300 inline-flex items-center gap-2 sm:gap-3">
                  SOCI-O-THON 2026
                  <span className="text-lg sm:text-xl font-mono font-bold tracking-normal text-amber-300 group-hover:text-amber-200 group-hover:translate-x-1 transition-all duration-300">
                    ↗
                  </span>
                </span>
              </h1>

              {/* Supporting Description at 17-20px */}
              <p className="text-[17px] sm:text-[19.5px] font-medium leading-[1.7] text-zinc-100 max-w-2xl drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)]">
                India&apos;s premier social-technical hackathon at RGIPT. Multi-disciplinary teams transform real-world grassroots challenges into working prototypes across rural tech, clean energy, health, women empowerment, and UN SDG themes. ₹30,000+ prize pool.
              </p>

              {/* Quick Actions Deck */}
              <div className="mt-5 flex items-center">
                <button
                  onClick={navigateToSociothon}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white hover:bg-zinc-200 text-[#111426] font-semibold text-xs sm:text-sm tracking-tight transition-all shadow-md active:scale-95 cursor-pointer"
                >
                  <span>Explore Hackathon</span>
                  <span>→</span>
                </button>
              </div>
            </div>

            {/* STAGE 3: Frames 451+ (NIRMAAN 2026) */}
            <div
              className={`w-full flex flex-col items-start text-left transition-all duration-700 ease-out ${
                frameStage === 3
                  ? "opacity-100 translate-y-0 relative z-10 pointer-events-auto"
                  : "opacity-0 translate-y-4 absolute inset-0 pointer-events-none"
              }`}
            >
              {/* Eyebrow Label */}
              <p className="text-[14px] sm:text-[15px] font-bold tracking-[0.24em] uppercase text-zinc-100 mb-2.5 drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
                Research &amp; Paper Presentations
              </p>

              {/* Headline - Directly clickable to trigger seamless blackout navigation */}
              <h1
                onClick={navigateToNirmaan}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    navigateToNirmaan();
                  }
                }}
                className="group cursor-pointer text-[clamp(3.85rem,7.5vw,6.5rem)] font-black tracking-tight leading-[0.98] mb-4 text-balance select-none transition-transform duration-300 hover:scale-[1.01] active:scale-[0.99] focus:outline-none"
                title="Click to enter NIRMAAN 2026 Experience"
              >
                <span className="bg-gradient-to-br from-white via-[#fbf7ff] to-[#ddd6fe] bg-clip-text text-transparent drop-shadow-[0_4px_18px_rgba(0,0,0,0.95)] drop-shadow-[0_0_35px_rgba(216,180,254,0.45)] group-hover:from-white group-hover:to-purple-200 transition-all duration-300 inline-flex items-center gap-2 sm:gap-3">
                  NIRMAAN 2026
                  <span className="text-lg sm:text-xl font-mono font-bold tracking-normal text-purple-300 group-hover:text-purple-200 group-hover:translate-x-1 transition-all duration-300">
                    ↗
                  </span>
                </span>
              </h1>

              {/* Supporting Description at 17-20px */}
              <p className="text-[17px] sm:text-[19.5px] font-medium leading-[1.7] text-zinc-100 max-w-2xl drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)]">
                National social-technical conference bringing together students, scientists, faculty, and NGOs. Present impactful research papers and posters published with official ISBN conference proceedings. ₹10,000+ prize pool.
              </p>

              {/* Quick Actions Deck */}
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <button
                  onClick={navigateToNirmaan}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white hover:bg-zinc-200 text-[#111426] font-semibold text-xs sm:text-sm tracking-tight transition-all shadow-md active:scale-95 cursor-pointer"
                >
                  <span>Explore Conference</span>
                  <span>→</span>
                </button>

                <a
                  href="https://sociothon-nirmaan.vercel.app/nirmaan"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4.5 py-2 rounded-full bg-[#252448]/85 hover:bg-[#2e2d57] border border-amber-400/40 text-amber-200 hover:text-white font-mono text-xs sm:text-sm tracking-tight backdrop-blur-xl transition-all shadow-sm active:scale-95 group"
                >
                  <span className="relative flex h-2 w-2 shrink-0">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-400" />
                  </span>
                  <span>Daily Quiz Portal</span>
                  <span className="text-[11px] group-hover:translate-x-0.5 transition-transform">↗</span>
                </a>
              </div>
            </div>

            {/* STAGE 4: Frames 651 to 1000 (SOUHARDYA 2026 Finale) */}
            <div
              className={`w-full flex flex-col items-start text-left transition-all duration-700 ease-out ${
                frameStage === 4
                  ? "opacity-100 translate-y-0 relative z-10 pointer-events-auto"
                  : "opacity-0 translate-y-4 absolute inset-0 pointer-events-none"
              }`}
            >
              {/* Eyebrow Label */}
              <p className="text-[13px] sm:text-[14px] font-semibold tracking-[0.22em] uppercase text-zinc-200 mb-2.5 drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
                Social Services Council · RGIPT Jais
              </p>

              {/* Headline */}
              <h1 className="text-[clamp(3.5rem,7vw,5.75rem)] font-extrabold tracking-tight leading-[1.0] mb-4 text-balance">
                <span className="bg-gradient-to-br from-white via-[#f8f7ff] to-[#ddd6fe] bg-clip-text text-transparent drop-shadow-[0_4px_16px_rgba(0,0,0,0.9)] drop-shadow-[0_0_30px_rgba(216,180,254,0.35)]">
                  SOUHARDYA 2026
                </span>
              </h1>

              {/* Supporting Description at 16-18px */}
              <p className="text-[16px] sm:text-[18px] font-normal leading-[1.7] text-zinc-200/95 max-w-xl drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
                The grand national social festival uniting Soci-o-thon, Nirmaan, and creative competitions. Join visionary students, scientists, and changemakers across India to engineer meaningful grassroots transformation.
              </p>
            </div>
          </div>
        </div>

        {/* BOTTOM OVERSIZED BRAND TEXT: "SOUHARDYA" */}
        <div className="relative z-20 w-full flex flex-col items-center justify-end pointer-events-none select-none pb-2 sm:pb-3">
          <div className="w-[90vw] max-w-[90vw] mx-auto text-center flex flex-col items-center">
            <h2 className="w-full text-center font-black tracking-[-0.03em] uppercase leading-[0.82] text-[clamp(2.5rem,13vw,9.5rem)] whitespace-nowrap bg-gradient-to-b from-white via-[#f5f0ff] to-[#e9d5ff] bg-clip-text text-transparent drop-shadow-[0_12px_30px_rgba(0,0,0,0.95)] drop-shadow-[0_0_35px_rgba(244,114,182,0.32)] drop-shadow-[0_0_75px_rgba(216,180,254,0.22)]">
              SOUHARDYA
            </h2>

            {/* Delicate horizontal horizon light ray beneath SOUHARDYA */}
            <div className="w-full h-px bg-gradient-to-r from-transparent via-[#d48b9f]/40 via-50% to-transparent mt-1" />
          </div>
        </div>

        {/* REGISTRATION & PAYMENT MODAL */}
        <PaymentModal
          isOpen={isRegisterModalOpen}
          onClose={() => setIsRegisterModalOpen(false)}
          initialTab="sociothon"
        />
      </div>
    </div>
  );
}
