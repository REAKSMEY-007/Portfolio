import { useEffect, useRef } from "react";

type RGB = { r: number; g: number; b: number };

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: RGB;
  pulse: number;
  pulseSpeed: number;
}

interface DataPulse {
  from: number;
  to: number;
  progress: number;
  speed: number;
  color: RGB;
}

const DARK_COLORS: RGB[] = [
  { r: 6, g: 182, b: 212 }, // cyan
  { r: 99, g: 102, b: 241 }, // indigo
  { r: 168, g: 85, b: 247 }, // violet
];

const LIGHT_COLORS: RGB[] = [
  { r: 79, g: 70, b: 229 }, // indigo
  { r: 2, g: 132, b: 199 }, // sky
  { r: 71, g: 85, b: 105 }, // slate
];

const CONNECTION_DISTANCE = 140;
const MOUSE_DISTANCE = 170;
const NODE_COUNT_MIN = 70;
const NODE_COUNT_MAX = 90;

type ThemePalette = {
  background: string;
  colors: RGB[];
  connectionAlpha: number;
  gridStroke: string;
  ambient: { color: RGB; alpha: number }[];
  mouseLine: string;
  mouseGlow: string;
  vignette: string;
};

function getThemePalette(isDark: boolean): ThemePalette {
  if (isDark) {
    return {
      background: "#050816",
      colors: DARK_COLORS,
      connectionAlpha: 0.22,
      gridStroke: "rgba(56, 189, 248, 0.04)",
      ambient: [
        { color: { r: 6, g: 182, b: 212 }, alpha: 0.12 },
        { color: { r: 99, g: 102, b: 241 }, alpha: 0.14 },
        { color: { r: 168, g: 85, b: 247 }, alpha: 0.08 },
      ],
      mouseLine: "34, 211, 238",
      mouseGlow: "rgba(34, 211, 238, 0.08)",
      vignette:
        "radial-gradient(ellipse at center, transparent 35%, rgba(5,8,22,0.18) 75%, rgba(5,8,22,0.45) 100%)",
    };
  }

  return {
    background: "#eef2ff",
    colors: LIGHT_COLORS,
    connectionAlpha: 0.14,
    gridStroke: "rgba(15, 23, 42, 0.05)",
    ambient: [
      { color: { r: 79, g: 70, b: 229 }, alpha: 0.08 },
      { color: { r: 2, g: 132, b: 199 }, alpha: 0.07 },
      { color: { r: 148, g: 163, b: 184 }, alpha: 0.05 },
    ],
    mouseLine: "79, 70, 229",
    mouseGlow: "rgba(79, 70, 229, 0.08)",
    vignette:
      "radial-gradient(ellipse at center, rgba(248,250,252,0) 30%, rgba(248,250,252,0.35) 75%, rgba(226,232,240,0.55) 100%)",
  };
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function randomBetween(min: number, max: number) {
  return min + Math.random() * (max - min);
}

function rgba(color: RGB, alpha: number) {
  return `rgba(${color.r}, ${color.g}, ${color.b}, ${alpha})`;
}

function createNodes(width: number, height: number, colors: RGB[]): Node[] {
  const count = Math.floor(randomBetween(NODE_COUNT_MIN, NODE_COUNT_MAX + 1));

  return Array.from({ length: count }, () => {
    const color = colors[Math.floor(Math.random() * colors.length)];

    return {
      x: Math.random() * width,
      y: Math.random() * height,
      vx: randomBetween(-0.28, 0.28),
      vy: randomBetween(-0.28, 0.28),
      radius: randomBetween(1.2, 2.6),
      color,
      pulse: Math.random() * Math.PI * 2,
      pulseSpeed: randomBetween(0.008, 0.02),
    };
  });
}

function drawGrid(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  strokeStyle: string,
) {
  ctx.save();
  ctx.strokeStyle = strokeStyle;
  ctx.lineWidth = 1;

  const horizonY = height * 0.28;
  const vanishX = width * 0.5;
  const bottomY = height + 40;
  const verticalLines = 18;
  const horizontalLines = 14;

  for (let i = 0; i <= verticalLines; i += 1) {
    const t = i / verticalLines;
    const bottomX = -width * 0.2 + t * width * 1.4;
    ctx.beginPath();
    ctx.moveTo(vanishX, horizonY);
    ctx.lineTo(bottomX, bottomY);
    ctx.stroke();
  }

  for (let i = 0; i <= horizontalLines; i += 1) {
    const t = i / horizontalLines;
    const perspective = t * t;
    const y = horizonY + perspective * (bottomY - horizonY);
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }

  ctx.restore();
}

function drawAmbientGlow(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  palette: ThemePalette,
) {
  const [a, b, c] = palette.ambient;

  const topLeft = ctx.createRadialGradient(0, 0, 0, 0, 0, width * 0.45);
  topLeft.addColorStop(0, rgba(a.color, a.alpha));
  topLeft.addColorStop(1, rgba(a.color, 0));
  ctx.fillStyle = topLeft;
  ctx.fillRect(0, 0, width, height);

  const bottomRight = ctx.createRadialGradient(
    width,
    height,
    0,
    width,
    height,
    width * 0.5,
  );
  bottomRight.addColorStop(0, rgba(b.color, b.alpha));
  bottomRight.addColorStop(1, rgba(b.color, 0));
  ctx.fillStyle = bottomRight;
  ctx.fillRect(0, 0, width, height);

  const topRight = ctx.createRadialGradient(width, 0, 0, width, 0, width * 0.35);
  topRight.addColorStop(0, rgba(c.color, c.alpha));
  topRight.addColorStop(1, rgba(c.color, 0));
  ctx.fillStyle = topRight;
  ctx.fillRect(0, 0, width, height);
}

export default function TechBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    const mouse = { x: -9999, y: -9999, active: false };
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let isDark = document.documentElement.classList.contains("dark");
    let palette = getThemePalette(isDark);
    let nodes = createNodes(width, height, palette.colors);
    let pulses: DataPulse[] = [];
    let frameId = 0;
    let lastTime = 0;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (nodes.length === 0) {
        nodes = createNodes(width, height, palette.colors);
      }
    };

    const syncTheme = () => {
      const nextIsDark = document.documentElement.classList.contains("dark");
      if (nextIsDark === isDark) return;
      isDark = nextIsDark;
      palette = getThemePalette(isDark);
      nodes = createNodes(width, height, palette.colors);
      pulses = [];
    };

    const onMouseMove = (event: MouseEvent) => {
      mouse.x = event.clientX;
      mouse.y = event.clientY;
      mouse.active = true;
    };

    const onMouseLeave = () => {
      mouse.active = false;
      mouse.x = -9999;
      mouse.y = -9999;
    };

    const spawnPulse = (from: number, to: number, color: RGB) => {
      if (pulses.length > 28) return;
      if (Math.random() > 0.012) return;

      pulses.push({
        from,
        to,
        progress: 0,
        speed: randomBetween(0.003, 0.008),
        color,
      });
    };

    const render = (time: number) => {
      const delta = lastTime ? clamp((time - lastTime) / 16.67, 0.5, 2) : 1;
      lastTime = time;

      context.clearRect(0, 0, width, height);
      context.fillStyle = palette.background;
      context.fillRect(0, 0, width, height);

      drawAmbientGlow(context, width, height, palette);
      drawGrid(context, width, height, palette.gridStroke);

      for (const node of nodes) {
        node.x += node.vx * delta;
        node.y += node.vy * delta;
        node.pulse += node.pulseSpeed * delta;

        if (node.x < -20) node.x = width + 20;
        if (node.x > width + 20) node.x = -20;
        if (node.y < -20) node.y = height + 20;
        if (node.y > height + 20) node.y = -20;

        if (mouse.active) {
          const dx = mouse.x - node.x;
          const dy = mouse.y - node.y;
          const dist = Math.hypot(dx, dy);

          if (dist < MOUSE_DISTANCE && dist > 0.001) {
            const pull = (1 - dist / MOUSE_DISTANCE) * 0.0035 * delta;
            node.vx += (dx / dist) * pull;
            node.vy += (dy / dist) * pull;
          }
        }

        node.vx *= 0.998;
        node.vy *= 0.998;
        node.vx = clamp(node.vx, -0.45, 0.45);
        node.vy = clamp(node.vy, -0.45, 0.45);
      }

      for (let i = 0; i < nodes.length; i += 1) {
        const a = nodes[i];

        for (let j = i + 1; j < nodes.length; j += 1) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);

          if (dist < CONNECTION_DISTANCE) {
            const alpha =
              (1 - dist / CONNECTION_DISTANCE) * palette.connectionAlpha;
            context.strokeStyle = rgba(a.color, alpha);
            context.lineWidth = 1;
            context.beginPath();
            context.moveTo(a.x, a.y);
            context.lineTo(b.x, b.y);
            context.stroke();

            spawnPulse(i, j, a.color);
          }
        }

        if (mouse.active) {
          const dx = mouse.x - a.x;
          const dy = mouse.y - a.y;
          const dist = Math.hypot(dx, dy);

          if (dist < MOUSE_DISTANCE) {
            const alpha = (1 - dist / MOUSE_DISTANCE) * 0.35;
            context.strokeStyle = `rgba(${palette.mouseLine}, ${alpha})`;
            context.lineWidth = 1;
            context.beginPath();
            context.moveTo(a.x, a.y);
            context.lineTo(mouse.x, mouse.y);
            context.stroke();
          }
        }
      }

      pulses = pulses.filter((pulse) => {
        pulse.progress += pulse.speed * delta;
        if (pulse.progress >= 1) return false;

        const from = nodes[pulse.from];
        const to = nodes[pulse.to];
        if (!from || !to) return false;

        const x = from.x + (to.x - from.x) * pulse.progress;
        const y = from.y + (to.y - from.y) * pulse.progress;

        const glow = context.createRadialGradient(x, y, 0, x, y, 8);
        glow.addColorStop(0, rgba(pulse.color, 0.95));
        glow.addColorStop(0.5, rgba(pulse.color, 0.35));
        glow.addColorStop(1, rgba(pulse.color, 0));
        context.fillStyle = glow;
        context.beginPath();
        context.arc(x, y, 2.2, 0, Math.PI * 2);
        context.fill();

        return true;
      });

      for (const node of nodes) {
        const pulseScale = 1 + Math.sin(node.pulse) * 0.25;
        const radius = node.radius * pulseScale;

        const glow = context.createRadialGradient(
          node.x,
          node.y,
          0,
          node.x,
          node.y,
          radius * 5,
        );
        glow.addColorStop(0, rgba(node.color, 0.9));
        glow.addColorStop(0.35, rgba(node.color, 0.25));
        glow.addColorStop(1, rgba(node.color, 0));
        context.fillStyle = glow;
        context.beginPath();
        context.arc(node.x, node.y, radius * 5, 0, Math.PI * 2);
        context.fill();

        context.fillStyle = rgba(node.color, 0.95);
        context.beginPath();
        context.arc(node.x, node.y, radius, 0, Math.PI * 2);
        context.fill();
      }

      if (mouse.active) {
        const cursorGlow = context.createRadialGradient(
          mouse.x,
          mouse.y,
          0,
          mouse.x,
          mouse.y,
          80,
        );
        cursorGlow.addColorStop(0, palette.mouseGlow);
        cursorGlow.addColorStop(1, `rgba(${palette.mouseLine}, 0)`);
        context.fillStyle = cursorGlow;
        context.fillRect(mouse.x - 80, mouse.y - 80, 160, 160);
      }

      frameId = window.requestAnimationFrame(render);
    };

    const handleVisibility = () => {
      if (document.hidden) {
        window.cancelAnimationFrame(frameId);
        frameId = 0;
        return;
      }
      if (!frameId) {
        lastTime = 0;
        frameId = window.requestAnimationFrame(render);
      }
    };

    resize();
    const themeObserver = new MutationObserver(syncTheme);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mouseleave", onMouseLeave);
    document.addEventListener("visibilitychange", handleVisibility);
    frameId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(frameId);
      themeObserver.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#eef2ff] dark:bg-[#050816]"
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(248,250,252,0)_30%,rgba(248,250,252,0.35)_75%,rgba(226,232,240,0.55)_100%)] dark:bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(5,8,22,0.18)_75%,rgba(5,8,22,0.45)_100%)]" />
    </div>
  );
}
