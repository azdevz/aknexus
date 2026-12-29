"use client";
import { useEffect, useRef } from "react";

// the look, exactly as set in the tool
const SETTINGS = {
  "device": "combo",
  "motion": "open",
  "finish": "blue",
  "scroll": 1,
  "speed": 0.5,
  "tilt": 0.06,
  "zoom": 1.3,
  "shadow": 0.5,
  "glare": 0.4,
  "bg": {
    "c1": "#e3e9f0",
    "c2": "#aab6c6",
    "type": "radial"
  },
  "light": {
    "exposure": 1,
    "rim": 0.6
  },
  "ratio": "4:5",
  "hover": "tilt",
  "hoverAmount": 0.5,
  "duration": 10
};

// AK Nexus screenshots (public/devices). Swap these files to show another site.
const SCREENS = {
  desktop: "/devices/aknexus-desktop.jpg",
  mobile: "/devices/aknexus-mobile.jpg",
};

const loadImage = (src: string) => new Promise<HTMLImageElement>((res, rej) => { const i = new Image(); i.crossOrigin = "anonymous"; i.onload = () => res(i); i.onerror = rej; i.src = src; });

export default function Device({ className, label = "AK Nexus website shown on a laptop and a phone" }: { className?: string; label?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    let raf = 0, live = true, visible = true;
    let studio: Awaited<ReturnType<typeof setup>> | null = null;
    const el = ref.current;
    if (!el) return;

    // three.js is loaded only when this component mounts, keeping it out of the page's initial bundle
    async function setup() {
      const { createDevices } = await import("./devices");
      return createDevices();
    }

    // the cursor: the hover effect set in the tool
    const move = (e: PointerEvent) => { const r = el.getBoundingClientRect(); studio?.pointer(((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2, true); };
    const leave = () => studio?.pointer(0, 0, false);
    el.addEventListener("pointermove", move); el.addEventListener("pointerleave", leave);

    // pause rendering while the canvas is off-screen
    const io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; });
    io.observe(el);

    (async () => {
      const s = await setup();
      if (!live) { s.dispose(); return; }
      studio = s;
      const input = { desktop: await loadImage(SCREENS.desktop), mobile: await loadImage(SCREENS.mobile) };
      if (!live) return;
      await s.apply(SETTINGS, input);
      const t0 = performance.now();
      const loop = (now: number) => {
        if (!live) return;
        raf = requestAnimationFrame(loop);
        const c = ref.current;
        if (!c || !visible || s.ready === false) return;
        const dpr = Math.min(devicePixelRatio, 2), t = (now - t0) / 1000;
        s.renderTo(c, Math.round(c.clientWidth * dpr), Math.round(c.clientHeight * dpr), t % SETTINGS.duration, true);
      };
      raf = requestAnimationFrame(loop);
    })().catch(() => { /* screenshots failed to load: the canvas stays empty */ });

    return () => { live = false; cancelAnimationFrame(raf); io.disconnect(); el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave); studio?.dispose(); };
  }, []);
  return <canvas ref={ref} role="img" aria-label={label} className={className} style={{ display: "block", width: "100%", aspectRatio: "4 / 5" }} />;
}
