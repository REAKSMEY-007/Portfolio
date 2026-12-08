import { useEffect, useRef } from "react";
import * as THREE from "three";

const MAX_DPR = 2;
const STAR_COUNT = 5200;
const BAND_STAR_COUNT = 3000;
const EARTH_TEXTURE_WIDTH = 1024;
const EARTH_TEXTURE_HEIGHT = 512;
const ORBIT_DUST_COUNT = 520;
const ASTEROID_COUNT = 320;

const STAR_VERTEX_SHADER = `
attribute float aSize;
attribute vec3 aColor;

varying vec3 vColor;

void main() {
  vColor = aColor;
  vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
  gl_PointSize = aSize * (320.0 / max(-mvPosition.z, 1.0));
  gl_Position = projectionMatrix * mvPosition;
}
`;

const STAR_FRAGMENT_SHADER = `
uniform float uOpacity;

varying vec3 vColor;

void main() {
  float distanceToCenter = length(gl_PointCoord - vec2(0.5));
  float core = smoothstep(0.5, 0.0, distanceToCenter);
  float glow = pow(core, 2.5);

  gl_FragColor = vec4(vColor, (core * 0.72 + glow * 0.28) * uOpacity);

  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;

const ORBIT_DUST_VERTEX_SHADER = `
uniform float uTime;

attribute float aSize;
attribute vec3 aColor;
attribute float aAngle;
attribute float aRadius;

varying vec3 vColor;

void main() {
  float angle = aAngle + uTime * 0.012;
  vec3 orbitalPosition = vec3(cos(angle) * aRadius, sin(angle) * aRadius, position.z);

  vColor = aColor;
  vec4 mvPosition = modelViewMatrix * vec4(orbitalPosition, 1.0);
  gl_PointSize = aSize * (320.0 / max(-mvPosition.z, 1.0));
  gl_Position = projectionMatrix * mvPosition;
}
`;

const SUN_VERTEX_SHADER = `
varying vec3 vLocalPosition;
varying vec3 vWorldNormal;
varying vec3 vViewDirection;

void main() {
  vLocalPosition = position;

  vec4 worldPosition = modelMatrix * vec4(position, 1.0);
  vWorldNormal = normalize(mat3(modelMatrix) * normal);
  vViewDirection = normalize(cameraPosition - worldPosition.xyz);

  gl_Position = projectionMatrix * viewMatrix * worldPosition;
}
`;

const SUN_FRAGMENT_SHADER = `
uniform float uTime;

varying vec3 vLocalPosition;
varying vec3 vWorldNormal;
varying vec3 vViewDirection;

float hash31(vec3 p) {
  p = fract(p * 0.3183099 + vec3(0.1, 0.2, 0.3));
  p *= 17.0;
  return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
}

float noise31(vec3 x) {
  vec3 i = floor(x);
  vec3 f = fract(x);
  vec3 u = f * f * (3.0 - 2.0 * f);

  return mix(
    mix(
      mix(hash31(i + vec3(0.0, 0.0, 0.0)), hash31(i + vec3(1.0, 0.0, 0.0)), u.x),
      mix(hash31(i + vec3(0.0, 1.0, 0.0)), hash31(i + vec3(1.0, 1.0, 0.0)), u.x),
      u.y
    ),
    mix(
      mix(hash31(i + vec3(0.0, 0.0, 1.0)), hash31(i + vec3(1.0, 0.0, 1.0)), u.x),
      mix(hash31(i + vec3(0.0, 1.0, 1.0)), hash31(i + vec3(1.0, 1.0, 1.0)), u.x),
      u.y
    ),
    u.z
  );
}

float fbm31(vec3 p) {
  float value = 0.0;
  float amplitude = 0.5;
  float frequency = 1.0;

  for (int i = 0; i < 5; i++) {
    value += amplitude * noise31(p * frequency);
    frequency *= 2.03;
    amplitude *= 0.5;
  }

  return value;
}

void main() {
  vec3 p = normalize(vLocalPosition);
  float t = uTime * 0.024;

  float n1 = fbm31(p * 3.2 + vec3(t, -t * 0.68, t * 0.42));
  float n2 = fbm31(p * 7.4 + vec3(-t * 0.52, t * 0.83, -t * 0.37));
  float plasma = clamp(n1 * 0.76 + n2 * 0.42, 0.0, 1.0);
  plasma = smoothstep(0.28, 0.86, plasma);

  vec3 color = mix(vec3(0.64, 0.07, 0.012), vec3(0.98, 0.31, 0.018), plasma);
  color = mix(color, vec3(1.0, 0.88, 0.38), pow(plasma, 2.45));

  float fresnel = pow(
    1.0 - max(dot(normalize(vWorldNormal), normalize(vViewDirection)), 0.0),
    2.2
  );
  color += vec3(1.0, 0.38, 0.03) * fresnel * 0.72;

  gl_FragColor = vec4(color, 1.0);

  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;

const ATMOSPHERE_VERTEX_SHADER = `
varying vec3 vNormal;
varying vec3 vViewDirection;

void main() {
  vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
  vNormal = normalize(normalMatrix * normal);
  vViewDirection = normalize(-mvPosition.xyz);
  gl_Position = projectionMatrix * mvPosition;
}
`;

const ATMOSPHERE_FRAGMENT_SHADER = `
varying vec3 vNormal;
varying vec3 vViewDirection;

void main() {
  float rim = pow(1.0 - abs(dot(vNormal, vViewDirection)), 2.8);
  vec3 color = mix(vec3(0.015, 0.24, 0.85), vec3(0.38, 0.88, 1.0), rim);

  gl_FragColor = vec4(color, rim * 0.82);

  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function smoothstep(edge0: number, edge1: number, value: number) {
  const x = clamp((value - edge0) / (edge1 - edge0), 0, 1);
  return x * x * (3 - 2 * x);
}

function hash31(x: number, y: number, z: number) {
  const value = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453123;
  return value - Math.floor(value);
}

function noise31(x: number, y: number, z: number) {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const iz = Math.floor(z);
  const fx = x - ix;
  const fy = y - iy;
  const fz = z - iz;
  const ux = fx * fx * (3 - 2 * fx);
  const uy = fy * fy * (3 - 2 * fy);
  const uz = fz * fz * (3 - 2 * fz);

  const n000 = hash31(ix, iy, iz);
  const n100 = hash31(ix + 1, iy, iz);
  const n010 = hash31(ix, iy + 1, iz);
  const n110 = hash31(ix + 1, iy + 1, iz);
  const n001 = hash31(ix, iy, iz + 1);
  const n101 = hash31(ix + 1, iy, iz + 1);
  const n011 = hash31(ix, iy + 1, iz + 1);
  const n111 = hash31(ix + 1, iy + 1, iz + 1);

  const x00 = n000 + (n100 - n000) * ux;
  const x10 = n010 + (n110 - n010) * ux;
  const x01 = n001 + (n101 - n001) * ux;
  const x11 = n011 + (n111 - n011) * ux;
  const y0 = x00 + (x10 - x00) * uy;
  const y1 = x01 + (x11 - x01) * uy;

  return y0 + (y1 - y0) * uz;
}

function fbm31(x: number, y: number, z: number, octaves: number) {
  let value = 0;
  let amplitude = 0.5;
  let frequency = 1;

  for (let i = 0; i < octaves; i += 1) {
    value += amplitude * noise31(x * frequency, y * frequency, z * frequency);
    frequency *= 2.03;
    amplitude *= 0.5;
  }

  return value;
}

function makeCanvas(width: number, height: number) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  return canvas;
}

function makeTexture(canvas: HTMLCanvasElement, anisotropy: number, color: boolean) {
  const texture = new THREE.CanvasTexture(canvas);
  texture.anisotropy = anisotropy;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  if (color) texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

interface EarthTextureSet {
  day: THREE.CanvasTexture;
  night: THREE.CanvasTexture;
  bump: THREE.CanvasTexture;
  specular: THREE.CanvasTexture;
  clouds: THREE.CanvasTexture;
}

function createEarthTextures(anisotropy: number): EarthTextureSet {
  const dayCanvas = makeCanvas(EARTH_TEXTURE_WIDTH, EARTH_TEXTURE_HEIGHT);
  const nightCanvas = makeCanvas(EARTH_TEXTURE_WIDTH, EARTH_TEXTURE_HEIGHT);
  const bumpCanvas = makeCanvas(EARTH_TEXTURE_WIDTH, EARTH_TEXTURE_HEIGHT);
  const specularCanvas = makeCanvas(EARTH_TEXTURE_WIDTH, EARTH_TEXTURE_HEIGHT);
  const cloudCanvas = makeCanvas(EARTH_TEXTURE_WIDTH, EARTH_TEXTURE_HEIGHT);

  const dayContext = dayCanvas.getContext("2d", { willReadFrequently: true });
  const nightContext = nightCanvas.getContext("2d", { willReadFrequently: true });
  const bumpContext = bumpCanvas.getContext("2d", { willReadFrequently: true });
  const specularContext = specularCanvas.getContext("2d", { willReadFrequently: true });
  const cloudContext = cloudCanvas.getContext("2d", { willReadFrequently: true });

  if (
    !dayContext ||
    !nightContext ||
    !bumpContext ||
    !specularContext ||
    !cloudContext
  ) {
    throw new Error("Unable to create Earth texture contexts");
  }

  const dayData = dayContext.createImageData(
    EARTH_TEXTURE_WIDTH,
    EARTH_TEXTURE_HEIGHT,
  );
  const nightData = nightContext.createImageData(
    EARTH_TEXTURE_WIDTH,
    EARTH_TEXTURE_HEIGHT,
  );
  const bumpData = bumpContext.createImageData(
    EARTH_TEXTURE_WIDTH,
    EARTH_TEXTURE_HEIGHT,
  );
  const specularData = specularContext.createImageData(
    EARTH_TEXTURE_WIDTH,
    EARTH_TEXTURE_HEIGHT,
  );

  for (let y = 0; y < EARTH_TEXTURE_HEIGHT; y += 1) {
    const v = (y + 0.5) / EARTH_TEXTURE_HEIGHT;
    const latitude = (0.5 - v) * Math.PI;
    const cosLatitude = Math.cos(latitude);
    const sinLatitude = Math.sin(latitude);

    for (let x = 0; x < EARTH_TEXTURE_WIDTH; x += 1) {
      const u = (x + 0.5) / EARTH_TEXTURE_WIDTH;
      const longitude = (u * 2 - 1) * Math.PI;
      const px = cosLatitude * Math.cos(longitude);
      const py = sinLatitude;
      const pz = cosLatitude * Math.sin(longitude);

      const continental = fbm31(px * 1.35 + 11.3, py * 1.35 + 3.1, pz * 1.35 + 7.4, 4);
      const detail = fbm31(px * 4.6 + 2.8, py * 4.6 + 8.2, pz * 4.6 + 1.7, 5);
      const ridge = Math.abs(
        fbm31(px * 3.1 - 4.2, py * 3.1 + 6.3, pz * 3.1 - 2.8, 3) - 0.5,
      );

      const height = clamp(continental * 0.64 + detail * 0.26 + ridge * 0.28, 0, 1);
      const polarNoise = (detail - 0.5) * 0.09;
      const polar = Math.abs(py) > 0.86 + polarNoise;
      const land = height > 0.515;
      const ice = polar || (!land && Math.abs(py) > 0.925);

      let red = 0;
      let green = 0;
      let blue = 0;

      if (ice) {
        const iceShade = 218 + detail * 34;
        red = iceShade;
        green = iceShade + 4;
        blue = iceShade + 9;
      } else if (land) {
        const vegetation = fbm31(px * 8.1 + 6.1, py * 8.1 + 2.2, pz * 8.1 + 9.4, 3);
        const dryness = clamp((Math.abs(py) - 0.12) / 0.42, 0, 1);
        const mountain = clamp((height - 0.645) / 0.2, 0, 1);
        const desert = smoothstep(0.5, 0.72, detail) * dryness;

        red = 42 + vegetation * 54 + dryness * 52 + desert * 44;
        green = 82 + vegetation * 62 + dryness * 17 + desert * 6;
        blue = 34 + vegetation * 19 + dryness * 21;

        if (mountain > 0.02) {
          red += mountain * 49;
          green += mountain * 42;
          blue += mountain * 35;
        }

        if (height > 0.71 && Math.abs(py) > 0.43) {
          const snow = smoothstep(0.71, 0.81, height);
          red += (232 - red) * snow;
          green += (238 - green) * snow;
          blue += (244 - blue) * snow;
        }
      } else {
        const shore = smoothstep(0.43, 0.515, height);
        const deepWater = 1 - shore;
        red = 5 + shore * 17;
        green = 22 + shore * 116;
        blue = 56 + shore * 137 + deepWater * 8;
      }

      const grain = (detail - 0.5) * 18;
      red = clamp(red + grain, 0, 255);
      green = clamp(green + grain * 0.8, 0, 255);
      blue = clamp(blue + grain * 0.65, 0, 255);

      const index = (y * EARTH_TEXTURE_WIDTH + x) * 4;
      dayData.data[index] = red;
      dayData.data[index + 1] = green;
      dayData.data[index + 2] = blue;
      dayData.data[index + 3] = 255;

      const bumpValue = land
        ? clamp(72 + height * 158 + ridge * 38, 0, 255)
        : clamp(34 + detail * 26, 0, 255);
      bumpData.data[index] = bumpValue;
      bumpData.data[index + 1] = bumpValue;
      bumpData.data[index + 2] = bumpValue;
      bumpData.data[index + 3] = 255;

      const specularValue = ice ? 92 : land ? 26 : clamp(180 + detail * 60, 0, 255);
      specularData.data[index] = specularValue;
      specularData.data[index + 1] = specularValue;
      specularData.data[index + 2] = specularValue;
      specularData.data[index + 3] = 255;

      nightData.data[index] = 0;
      nightData.data[index + 1] = 0;
      nightData.data[index + 2] = 0;
      nightData.data[index + 3] = 255;

      if (land && !ice && Math.abs(py) < 0.82) {
        const coast = height < 0.575;
        const cityChance = (coast ? 0.054 : 0.013) * (1 - Math.abs(py) * 0.52);

        if (Math.random() < cityChance) {
          const brightness = 95 + Math.random() * 160;
          nightData.data[index] = brightness;
          nightData.data[index + 1] = brightness * 0.82;
          nightData.data[index + 2] = brightness * 0.54;
        }
      }
    }
  }

  dayContext.putImageData(dayData, 0, 0);
  nightContext.putImageData(nightData, 0, 0);
  bumpContext.putImageData(bumpData, 0, 0);
  specularContext.putImageData(specularData, 0, 0);

  const nightGlowCanvas = makeCanvas(EARTH_TEXTURE_WIDTH, EARTH_TEXTURE_HEIGHT);
  const nightGlowContext = nightGlowCanvas.getContext("2d", { willReadFrequently: true });

  if (nightGlowContext) {
    nightGlowContext.filter = "blur(2.5px)";
    nightGlowContext.drawImage(nightCanvas, 0, 0);
    nightContext.globalCompositeOperation = "lighter";
    nightContext.drawImage(nightGlowCanvas, 0, 0);
    nightContext.globalCompositeOperation = "source-over";
  }

  const cloudData = cloudContext.createImageData(
    EARTH_TEXTURE_WIDTH,
    EARTH_TEXTURE_HEIGHT,
  );

  for (let y = 0; y < EARTH_TEXTURE_HEIGHT; y += 1) {
    const v = (y + 0.5) / EARTH_TEXTURE_HEIGHT;
    const latitude = (0.5 - v) * Math.PI;
    const cosLatitude = Math.cos(latitude);
    const sinLatitude = Math.sin(latitude);

    for (let x = 0; x < EARTH_TEXTURE_WIDTH; x += 1) {
      const u = (x + 0.5) / EARTH_TEXTURE_WIDTH;
      const longitude = (u * 2 - 1) * Math.PI;
      const px = cosLatitude * Math.cos(longitude);
      const py = sinLatitude;
      const pz = cosLatitude * Math.sin(longitude);

      const warp = fbm31(px * 1.7 + 3.1, py * 1.7 + 7.6, pz * 1.7 + 2.4, 3);
      const cloudNoise = fbm31(
        px * 3.6 + warp * 1.1,
        py * 3.6 + warp * 0.45,
        pz * 3.6 - warp * 0.65,
        5,
      );
      const latitudeBands = 0.5 + 0.5 * Math.sin(latitude * 5.8 + cloudNoise * 4.2);
      const coverage = smoothstep(
        0.55,
        0.79,
        cloudNoise * 0.8 + latitudeBands * 0.18,
      );

      const index = (y * EARTH_TEXTURE_WIDTH + x) * 4;

      if (coverage > 0.008) {
        cloudData.data[index] = 242;
        cloudData.data[index + 1] = 247;
        cloudData.data[index + 2] = 255;
        cloudData.data[index + 3] = coverage * 232;
      }
    }
  }

  cloudContext.putImageData(cloudData, 0, 0);

  return {
    day: makeTexture(dayCanvas, anisotropy, true),
    night: makeTexture(nightCanvas, anisotropy, true),
    bump: makeTexture(bumpCanvas, anisotropy, false),
    specular: makeTexture(specularCanvas, anisotropy, false),
    clouds: makeTexture(cloudCanvas, anisotropy, true),
  };
}

interface MoonTextureSet {
  color: THREE.CanvasTexture;
  bump: THREE.CanvasTexture;
}

function createMoonTextures(anisotropy: number): MoonTextureSet {
  const width = 512;
  const height = 256;
  const colorCanvas = makeCanvas(width, height);
  const bumpCanvas = makeCanvas(width, height);
  const colorContext = colorCanvas.getContext("2d", { willReadFrequently: true });
  const bumpContext = bumpCanvas.getContext("2d", { willReadFrequently: true });

  if (!colorContext || !bumpContext) {
    throw new Error("Unable to create Moon texture contexts");
  }

  colorContext.fillStyle = "#8a867f";
  colorContext.fillRect(0, 0, width, height);
  bumpContext.fillStyle = "#7c7c7c";
  bumpContext.fillRect(0, 0, width, height);

  for (let i = 0; i < 13; i += 1) {
    const x = Math.random() * width;
    const y = Math.random() * height;
    const radius = 18 + Math.random() * 46;

    const maria = colorContext.createRadialGradient(x, y, 0, x, y, radius);
    maria.addColorStop(0, "rgba(64,62,59,0.42)");
    maria.addColorStop(0.65, "rgba(92,89,84,0.24)");
    maria.addColorStop(1, "rgba(120,115,108,0)");
    colorContext.fillStyle = maria;
    colorContext.beginPath();
    colorContext.arc(x, y, radius, 0, Math.PI * 2);
    colorContext.fill();

    const mariaBump = bumpContext.createRadialGradient(x, y, 0, x, y, radius);
    mariaBump.addColorStop(0, "rgba(105,105,105,0.42)");
    mariaBump.addColorStop(1, "rgba(124,124,124,0)");
    bumpContext.fillStyle = mariaBump;
    bumpContext.beginPath();
    bumpContext.arc(x, y, radius, 0, Math.PI * 2);
    bumpContext.fill();
  }

  for (let i = 0; i < 190; i += 1) {
    const x = Math.random() * width;
    const y = Math.random() * height;
    const radius = 1.5 + Math.random() * 17;

    const crater = colorContext.createRadialGradient(
      x - radius * 0.22,
      y - radius * 0.22,
      0,
      x,
      y,
      radius,
    );
    crater.addColorStop(0, "rgba(46,44,41,0.62)");
    crater.addColorStop(0.62, "rgba(94,91,86,0.25)");
    crater.addColorStop(0.86, "rgba(218,214,207,0.3)");
    crater.addColorStop(1, "rgba(160,155,148,0)");
    colorContext.fillStyle = crater;
    colorContext.beginPath();
    colorContext.arc(x, y, radius, 0, Math.PI * 2);
    colorContext.fill();

    const craterBump = bumpContext.createRadialGradient(
      x - radius * 0.18,
      y - radius * 0.18,
      0,
      x,
      y,
      radius,
    );
    craterBump.addColorStop(0, "rgba(28,28,28,0.9)");
    craterBump.addColorStop(0.7, "rgba(68,68,68,0.82)");
    craterBump.addColorStop(0.9, "rgba(228,228,228,0.92)");
    craterBump.addColorStop(1, "rgba(124,124,124,0)");
    bumpContext.fillStyle = craterBump;
    bumpContext.beginPath();
    bumpContext.arc(x, y, radius, 0, Math.PI * 2);
    bumpContext.fill();
  }

  return {
    color: makeTexture(colorCanvas, anisotropy, true),
    bump: makeTexture(bumpCanvas, anisotropy, false),
  };
}

function createGlowTexture() {
  const size = 256;
  const canvas = makeCanvas(size, size);
  const context = canvas.getContext("2d", { willReadFrequently: true });

  if (!context) {
    throw new Error("Unable to create glow texture");
  }

  const gradient = context.createRadialGradient(
    size / 2,
    size / 2,
    0,
    size / 2,
    size / 2,
    size / 2,
  );
  gradient.addColorStop(0, "rgba(255,255,255,1)");
  gradient.addColorStop(0.12, "rgba(255,255,255,0.92)");
  gradient.addColorStop(0.34, "rgba(255,255,255,0.38)");
  gradient.addColorStop(0.68, "rgba(255,255,255,0.1)");
  gradient.addColorStop(1, "rgba(255,255,255,0)");
  context.fillStyle = gradient;
  context.fillRect(0, 0, size, size);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function createSunRayTexture() {
  const size = 512;
  const canvas = makeCanvas(size, size);
  const context = canvas.getContext("2d");

  if (!context) {
    throw new Error("Unable to create sun ray texture");
  }

  const center = size / 2;
  context.translate(center, center);

  for (let i = 0; i < 34; i += 1) {
    const angle = (i / 34) * Math.PI * 2 + (Math.random() - 0.5) * 0.075;
    const inner = size * 0.055;
    const outer = size * (0.22 + Math.random() * 0.27);
    const halfWidth = 0.008 + Math.random() * 0.016;

    context.save();
    context.rotate(angle);

    const gradient = context.createLinearGradient(inner, 0, outer, 0);
    gradient.addColorStop(0, "rgba(255,255,255,0.9)");
    gradient.addColorStop(0.28, "rgba(255,255,255,0.32)");
    gradient.addColorStop(1, "rgba(255,255,255,0)");

    context.fillStyle = gradient;
    context.beginPath();
    context.moveTo(inner, 0);
    context.lineTo(outer, -outer * halfWidth);
    context.lineTo(outer, outer * halfWidth);
    context.closePath();
    context.fill();
    context.restore();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function createStarField(count: number, band: boolean) {
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const sizes = new Float32Array(count);
  const palette = [0xbcd6ff, 0xffffff, 0xfff1d0, 0xffcc8a, 0x9fb8ff];
  const bandRotation = new THREE.Matrix4().makeRotationFromEuler(
    new THREE.Euler(-0.42, 0.18, -0.58),
  );

  for (let i = 0; i < count; i += 1) {
    const index = i * 3;
    let x = 0;
    let y = 0;
    let z = 0;

    if (band) {
      const radius = 58 + Math.random() * 94;
      const angle = Math.random() * Math.PI * 2;
      const thickness = (Math.random() + Math.random() + Math.random() - 1.5) * 11;
      const position = new THREE.Vector3(
        Math.cos(angle) * radius,
        thickness,
        Math.sin(angle) * radius,
      );
      position.applyMatrix4(bandRotation);
      x = position.x;
      y = position.y;
      z = position.z;
    } else {
      const radius = 52 + Math.random() * 116;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const sinPhi = Math.sin(phi);
      x = radius * sinPhi * Math.cos(theta);
      y = radius * Math.cos(phi);
      z = radius * sinPhi * Math.sin(theta);
    }

    positions[index] = x;
    positions[index + 1] = y;
    positions[index + 2] = z;

    const color = new THREE.Color(palette[Math.floor(Math.random() * palette.length)]);
    const brightness = 0.68 + Math.random() * 0.58;
    colors[index] = color.r * brightness;
    colors[index + 1] = color.g * brightness;
    colors[index + 2] = color.b * brightness;
    sizes[i] = band ? 0.08 + Math.random() * 0.24 : 0.16 + Math.random() * 0.58;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute("aColor", new THREE.BufferAttribute(colors, 3));
  geometry.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));

  const material = new THREE.ShaderMaterial({
    uniforms: {
      uOpacity: { value: band ? 0.25 : 0.92 },
    },
    vertexShader: STAR_VERTEX_SHADER,
    fragmentShader: STAR_FRAGMENT_SHADER,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    toneMapped: false,
  });

  const points = new THREE.Points(geometry, material);
  points.frustumCulled = false;
  points.renderOrder = band ? -3 : -2;
  return points;
}

function createOrbitParticles(
  count: number,
  minRadius: number,
  maxRadius: number,
  palette: number[],
  opacity: number,
): THREE.Points<THREE.BufferGeometry, THREE.ShaderMaterial> {
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const sizes = new Float32Array(count);
  const angles = new Float32Array(count);
  const radii = new Float32Array(count);

  for (let i = 0; i < count; i += 1) {
    const index = i * 3;
    const angle = Math.random() * Math.PI * 2;
    const radius = minRadius + Math.random() * (maxRadius - minRadius);

    positions[index] = Math.cos(angle) * radius;
    positions[index + 1] = Math.sin(angle) * radius;
    positions[index + 2] = (Math.random() - 0.5) * 0.14;

    const color = new THREE.Color(palette[Math.floor(Math.random() * palette.length)]);
    const brightness = 0.65 + Math.random() * 0.5;
    colors[index] = color.r * brightness;
    colors[index + 1] = color.g * brightness;
    colors[index + 2] = color.b * brightness;

    sizes[i] = 0.1 + Math.random() * 0.34;
    angles[i] = angle;
    radii[i] = radius;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute("aColor", new THREE.BufferAttribute(colors, 3));
  geometry.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));
  geometry.setAttribute("aAngle", new THREE.BufferAttribute(angles, 1));
  geometry.setAttribute("aRadius", new THREE.BufferAttribute(radii, 1));

  const material = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uOpacity: { value: opacity },
    },
    vertexShader: ORBIT_DUST_VERTEX_SHADER,
    fragmentShader: STAR_FRAGMENT_SHADER,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    toneMapped: false,
  });

  const points = new THREE.Points(geometry, material);
  points.frustumCulled = false;
  return points;
}

function createRingedPlanet(
  bodyColor: number,
  ringColor: number,
  radius: number,
  glowTexture: THREE.Texture,
) {
  const group = new THREE.Group();

  const body = new THREE.Mesh(
    new THREE.SphereGeometry(radius, 48, 32),
    new THREE.MeshPhongMaterial({
      color: bodyColor,
      emissive: new THREE.Color(bodyColor).multiplyScalar(0.12),
      shininess: 14,
    }),
  );
  group.add(body);

  const ring = new THREE.Mesh(
    new THREE.RingGeometry(radius * 1.45, radius * 2.3, 96),
    new THREE.MeshBasicMaterial({
      color: ringColor,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.46,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    }),
  );
  ring.rotation.x = -Math.PI / 2.7;
  group.add(ring);

  const halo = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: glowTexture,
      color: ringColor,
      transparent: true,
      opacity: 0.16,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }),
  );
  halo.scale.setScalar(radius * 7);
  group.add(halo);

  return { group, body, ring };
}

function disposeMaterial(material: THREE.Material) {
  for (const value of Object.values(material)) {
    if (value instanceof THREE.Texture) value.dispose();
  }
  material.dispose();
}

function disposeScene(scene: THREE.Scene) {
  scene.traverse((object) => {
    const mesh = object as THREE.Mesh;
    if (mesh.geometry) mesh.geometry.dispose();

    const material = mesh.material as THREE.Material | THREE.Material[] | undefined;

    if (Array.isArray(material)) {
      material.forEach(disposeMaterial);
    } else if (material) {
      disposeMaterial(material);
    }
  });
}

export default function MilkyWayBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let renderer: THREE.WebGLRenderer;

    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const getClearColor = () =>
      document.documentElement.classList.contains("dark") ? 0x050816 : 0xf8fafc;

    renderer.setClearColor(getClearColor(), 1);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, MAX_DPR));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 300);
    const world = new THREE.Group();
    scene.add(world);

    const anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    const glowTexture = createGlowTexture();
    const sunRayTexture = createSunRayTexture();
    const earthTextures = createEarthTextures(anisotropy);
    const moonTextures = createMoonTextures(anisotropy);

    const ambientLight = new THREE.AmbientLight(0x27344f, 0.38);
    scene.add(ambientLight);

    const earthFillLight = new THREE.DirectionalLight(0x8cb7f0, 1.25);
    earthFillLight.position.set(6, 7, 12);
    scene.add(earthFillLight);

    const sunGroup = new THREE.Group();
    world.add(sunGroup);

    const sunGeometry = new THREE.SphereGeometry(1.75, 96, 64);
    const sunMaterial = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
      },
      vertexShader: SUN_VERTEX_SHADER,
      fragmentShader: SUN_FRAGMENT_SHADER,
    });
    const sun = new THREE.Mesh(sunGeometry, sunMaterial);
    sunGroup.add(sun);

    const sunLight = new THREE.PointLight(0xfff0cd, 1400, 0, 2);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.set(1024, 1024);
    sunLight.shadow.camera.near = 0.5;
    sunLight.shadow.camera.far = 80;
    sunLight.shadow.bias = -0.0004;
    sunLight.shadow.normalBias = 0.018;
    sunGroup.add(sunLight);

    const coronaSprites: {
      sprite: THREE.Sprite;
      baseScale: number;
      baseOpacity: number;
      phase: number;
    }[] = [];

    [
      { scale: 9.4, opacity: 0.34, color: 0xff9d2e, phase: 0 },
      { scale: 14.5, opacity: 0.16, color: 0xff5f1c, phase: 1.7 },
      { scale: 22, opacity: 0.07, color: 0xff3d0a, phase: 3.1 },
    ].forEach((entry) => {
      const material = new THREE.SpriteMaterial({
        map: glowTexture,
        color: entry.color,
        transparent: true,
        opacity: entry.opacity,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const sprite = new THREE.Sprite(material);
      sprite.scale.setScalar(entry.scale);
      sunGroup.add(sprite);
      coronaSprites.push({
        sprite,
        baseScale: entry.scale,
        baseOpacity: entry.opacity,
        phase: entry.phase,
      });
    });

    const warmHalo = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: glowTexture,
        color: 0xff8a3d,
        transparent: true,
        opacity: 0.09,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    );
    warmHalo.scale.setScalar(44);
    warmHalo.renderOrder = -4;
    sunGroup.add(warmHalo);

    const sunRays: {
      sprite: THREE.Sprite;
      baseScale: number;
      baseOpacity: number;
      spin: number;
    }[] = [];

    [
      { scale: 27, opacity: 0.24, color: 0xfde047, spin: 0.018 },
      { scale: 36, opacity: 0.13, color: 0xf97316, spin: -0.012 },
      { scale: 48, opacity: 0.07, color: 0xdc2626, spin: 0.008 },
    ].forEach((entry) => {
      const sprite = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: sunRayTexture,
          color: entry.color,
          transparent: true,
          opacity: entry.opacity,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        }),
      );
      sprite.scale.setScalar(entry.scale);
      sprite.renderOrder = -3;
      sunGroup.add(sprite);
      sunRays.push({
        sprite,
        baseScale: entry.scale,
        baseOpacity: entry.opacity,
        spin: entry.spin,
      });
    });

    const solarFlares: {
      sprite: THREE.Sprite;
      baseScale: number;
      baseOpacity: number;
      angle: number;
      radius: number;
      speed: number;
      phase: number;
    }[] = [];

    for (let i = 0; i < 5; i += 1) {
      const baseScale = 2.6 + Math.random() * 2.4;
      const sprite = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: glowTexture,
          color: i % 2 === 0 ? 0xffb347 : 0xff6a2a,
          transparent: true,
          opacity: 0.3,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        }),
      );
      sprite.scale.setScalar(baseScale);
      sunGroup.add(sprite);
      solarFlares.push({
        sprite,
        baseScale,
        baseOpacity: 0.3,
        angle: (i / 5) * Math.PI * 2,
        radius: 2.3 + Math.random() * 1.4,
        speed: 0.06 + Math.random() * 0.05,
        phase: i * 1.4,
      });
    }

    const orbitSystem = new THREE.Group();
    world.add(orbitSystem);

    const earthSystem = new THREE.Group();
    orbitSystem.add(earthSystem);

    const earthOrbitCurve = new THREE.EllipseCurve(0, 0, 1, 1, 0, Math.PI * 2);
    const earthOrbitGeometry = new THREE.BufferGeometry().setFromPoints(
      earthOrbitCurve.getPoints(200).map((point) => new THREE.Vector3(point.x, point.y, 0)),
    );
    const orbitLine = new THREE.LineLoop(
      earthOrbitGeometry,
      new THREE.LineBasicMaterial({
        color: 0x67e8f9,
        transparent: true,
        opacity: 0.18,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    );
    orbitSystem.add(orbitLine);

    const orbitGlowLine = new THREE.LineLoop(
      earthOrbitGeometry,
      new THREE.LineBasicMaterial({
        color: 0x3b82f6,
        transparent: true,
        opacity: 0.07,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    );
    orbitSystem.add(orbitGlowLine);

    const orbitDust = createOrbitParticles(
      ORBIT_DUST_COUNT,
      0.985,
      1.015,
      [0x67e8f9, 0xfde68a, 0xffffff, 0xa5b4fc],
      0.42,
    );
    const asteroidBelt = createOrbitParticles(
      ASTEROID_COUNT,
      1.42,
      1.62,
      [0xd6d3d1, 0xf5c68a, 0x94a3b8, 0xfbbf24],
      0.26,
    );
    orbitSystem.add(orbitDust, asteroidBelt);

    const earthTilt = new THREE.Group();
    earthTilt.rotation.z = -0.41;
    earthSystem.add(earthTilt);

    const earthGeometry = new THREE.SphereGeometry(2.15, 128, 96);
    const sunDirection = { value: new THREE.Vector3(0.4, 0.5, -0.7) };
    const earthMaterial = new THREE.MeshPhongMaterial({
      map: earthTextures.day,
      bumpMap: earthTextures.bump,
      bumpScale: 0.055,
      specularMap: earthTextures.specular,
      specular: new THREE.Color(0x7fb8ff),
      shininess: 32,
      emissive: new THREE.Color(0xffb267),
      emissiveMap: earthTextures.night,
      emissiveIntensity: 1.1,
    });

    earthMaterial.onBeforeCompile = (shader) => {
      shader.uniforms.uSunDirection = sunDirection;
      shader.fragmentShader = shader.fragmentShader
        .replace(
          "#include <common>",
          `#include <common>
uniform vec3 uSunDirection;`,
        )
        .replace(
          "#include <emissivemap_fragment>",
          `#include <emissivemap_fragment>
float sunFacing = max(dot(normalize(normal), normalize((viewMatrix * vec4(uSunDirection, 0.0)).xyz)), 0.0);
totalEmissiveRadiance *= pow(1.0 - sunFacing, 2.4);`,
        );
    };
    earthMaterial.customProgramCacheKey = () => "earth-night-side-lights";

    const earth = new THREE.Mesh(earthGeometry, earthMaterial);
    earth.castShadow = true;
    earth.receiveShadow = true;
    earthTilt.add(earth);

    const cloudGeometry = new THREE.SphereGeometry(2.185, 128, 96);
    const cloudMaterial = new THREE.MeshPhongMaterial({
      map: earthTextures.clouds,
      transparent: true,
      opacity: 0.92,
      depthWrite: false,
      shininess: 8,
      specular: new THREE.Color(0x1f2a35),
    });
    const clouds = new THREE.Mesh(cloudGeometry, cloudMaterial);
    clouds.receiveShadow = true;
    earthTilt.add(clouds);

    const atmosphereGeometry = new THREE.SphereGeometry(2.34, 96, 64);
    const atmosphereMaterial = new THREE.ShaderMaterial({
      vertexShader: ATMOSPHERE_VERTEX_SHADER,
      fragmentShader: ATMOSPHERE_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      side: THREE.BackSide,
      blending: THREE.AdditiveBlending,
      toneMapped: false,
    });
    const atmosphere = new THREE.Mesh(atmosphereGeometry, atmosphereMaterial);
    earthTilt.add(atmosphere);

    const earthAuraMaterial = new THREE.SpriteMaterial({
      map: glowTexture,
      color: 0x3b82f6,
      transparent: true,
      opacity: 0.18,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const earthAura = new THREE.Sprite(earthAuraMaterial);
    earthAura.scale.setScalar(10.5);
    earthSystem.add(earthAura);

    const moonOrbit = new THREE.Group();
    moonOrbit.rotation.x = 0.34;
    moonOrbit.rotation.z = -0.18;
    earthSystem.add(moonOrbit);

    const moonOrbitRadius = 3.85;
    const orbitCurve = new THREE.EllipseCurve(
      0,
      0,
      moonOrbitRadius,
      moonOrbitRadius,
      0,
      Math.PI * 2,
    );
    const orbitPoints = orbitCurve.getPoints(160).map((point) => {
      return new THREE.Vector3(point.x, 0, point.y);
    });
    const orbitGeometry = new THREE.BufferGeometry().setFromPoints(orbitPoints);
    const orbitMaterial = new THREE.LineBasicMaterial({
      color: 0x9db5d2,
      transparent: true,
      opacity: 0.16,
      depthWrite: false,
    });
    const moonOrbitLine = new THREE.LineLoop(orbitGeometry, orbitMaterial);
    moonOrbit.add(moonOrbitLine);

    const moonGeometry = new THREE.SphereGeometry(0.47, 64, 48);
    const moonMaterial = new THREE.MeshPhongMaterial({
      map: moonTextures.color,
      bumpMap: moonTextures.bump,
      bumpScale: 0.045,
      shininess: 2,
      specular: new THREE.Color(0x1b1b1b),
    });
    const moon = new THREE.Mesh(moonGeometry, moonMaterial);
    moon.castShadow = true;
    moon.receiveShadow = true;
    moonOrbit.add(moon);

    const moonGlow = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: glowTexture,
        color: 0xdbeafe,
        transparent: true,
        opacity: 0.3,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    );
    moonGlow.scale.setScalar(2.8);
    moonOrbit.add(moonGlow);

    const starField = createStarField(STAR_COUNT, false);
    const bandField = createStarField(BAND_STAR_COUNT, true);
    world.add(starField, bandField);

    const nebulaSprites: THREE.Sprite[] = [];
    [
      { position: [-30, 16, -82], scale: 92, color: 0x5b4bd6, opacity: 0.12 },
      { position: [34, -12, -96], scale: 110, color: 0x0f5d86, opacity: 0.1 },
      { position: [2, 26, -110], scale: 128, color: 0x8d2f7c, opacity: 0.075 },
      { position: [22, 5, -72], scale: 64, color: 0x24489e, opacity: 0.09 },
    ].forEach((entry) => {
      const material = new THREE.SpriteMaterial({
        map: glowTexture,
        color: entry.color,
        transparent: true,
        opacity: entry.opacity,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const sprite = new THREE.Sprite(material);
      sprite.position.set(entry.position[0], entry.position[1], entry.position[2]);
      sprite.scale.setScalar(entry.scale);
      sprite.renderOrder = -4;
      world.add(sprite);
      nebulaSprites.push(sprite);
    });

    const saturn = createRingedPlanet(0xe8c98a, 0xf4d7a1, 0.62, glowTexture);
    const distantPlanet = createRingedPlanet(0x9db6d8, 0xc7d2fe, 0.38, glowTexture);
    world.add(saturn.group, distantPlanet.group);

    const sunBase = new THREE.Vector3(8.9, 6.8, -15);
    const orbitCenter = new THREE.Vector3(7.5, 2.4, -6);
    const orbitRadii = new THREE.Vector2(5.4, 3.6);
    const saturnBase = new THREE.Vector3(14, -5, -58);
    const distantPlanetBase = new THREE.Vector3(18, 7, -74);
    const earthWorldPosition = new THREE.Vector3();
    const pointerTarget = new THREE.Vector2();
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reducedMotion = motionQuery.matches;
    let animationFrame = 0;
    let running = false;
    let elapsedTime = 0;
    let lastFrameTime = 0;
    let width = 0;
    let height = 0;

    const updateLayout = () => {
      width = window.innerWidth;
      height = window.innerHeight;

      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, MAX_DPR));
      renderer.setSize(width, height, false);

      const compact = width < 1024;
      camera.aspect = width / Math.max(height, 1);
      camera.position.z = compact ? 21 : 14;
      camera.position.x = 0;
      camera.position.y = 0;
      camera.updateProjectionMatrix();

      sunBase.set(compact ? 4.6 : 8.9, compact ? 4.7 : 6.8, -15);
      orbitCenter.set(compact ? 4.8 : 7.5, compact ? 1.2 : 2.4, -6);
      orbitRadii.set(compact ? 3.6 : 5.4, compact ? 2.5 : 3.6);

      orbitSystem.position.copy(orbitCenter);
      orbitSystem.rotation.set(0.28, 0, -0.22);
      orbitLine.scale.set(orbitRadii.x, orbitRadii.y, 1);
      orbitGlowLine.scale.set(orbitRadii.x * 1.06, orbitRadii.y * 1.06, 1);
      orbitDust.scale.set(orbitRadii.x, orbitRadii.y, 1);
      asteroidBelt.scale.set(orbitRadii.x, orbitRadii.y, 1);
      earthSystem.scale.setScalar(compact ? 0.68 : 1);
      sunGroup.position.copy(sunBase);
    };

    const updateScene = (elapsed: number, delta: number) => {
      const scroll = window.scrollY || window.pageYOffset || 0;
      const smoothing = 1 - Math.exp(-delta * 3.8);
      const scrollTarget = Math.min(scroll * 0.0015, 3.2);
      const pointerX = pointerTarget.x;
      const pointerY = pointerTarget.y;

      camera.position.x += (pointerX * 1.1 - camera.position.x) * smoothing;
      camera.position.y += (pointerY * 0.65 + scrollTarget - camera.position.y) * smoothing;
      camera.lookAt(0, 0, 0);

      sunGroup.position.set(
        sunBase.x + pointerX * 0.55,
        sunBase.y + pointerY * 0.32 - scrollTarget * 0.18,
        sunBase.z,
      );
      orbitSystem.position.set(
        orbitCenter.x + pointerX * 0.9,
        orbitCenter.y + pointerY * 0.52 - scrollTarget * 0.32,
        orbitCenter.z,
      );
      starField.position.set(pointerX * 0.35, pointerY * 0.2 + scrollTarget * 0.12, 0);
      bandField.position.set(pointerX * 0.18, pointerY * 0.12 + scrollTarget * 0.06, 0);
      saturn.group.position.set(
        saturnBase.x + pointerX * 0.4,
        saturnBase.y + pointerY * 0.25 - scrollTarget * 0.2,
        saturnBase.z,
      );
      distantPlanet.group.position.set(
        distantPlanetBase.x + pointerX * 0.28,
        distantPlanetBase.y + pointerY * 0.18 - scrollTarget * 0.14,
        distantPlanetBase.z,
      );

      const orbitAngle = elapsed * 0.035 - 2.6;
      earthSystem.position.set(
        Math.cos(orbitAngle) * orbitRadii.x,
        Math.sin(orbitAngle) * orbitRadii.y,
        0,
      );

      earth.rotation.y = elapsed * 0.018;
      clouds.rotation.y = elapsed * 0.026 + 0.4;
      moon.rotation.y = elapsed * 0.075;
      saturn.body.rotation.y = elapsed * 0.05;
      distantPlanet.body.rotation.y = -elapsed * 0.04;

      const moonAngle = elapsed * 0.17 + 2.1;
      moon.position.set(
        Math.cos(moonAngle) * moonOrbitRadius,
        0,
        Math.sin(moonAngle) * moonOrbitRadius,
      );
      moonGlow.position.copy(moon.position);

      sun.rotation.y = elapsed * 0.008;
      sunMaterial.uniforms.uTime.value = elapsed;
      orbitDust.material.uniforms.uTime.value = elapsed;
      asteroidBelt.material.uniforms.uTime.value = elapsed;
      orbitDust.material.uniforms.uOpacity.value =
        0.42 * (0.85 + 0.15 * Math.sin(elapsed * 0.7));
      asteroidBelt.material.uniforms.uOpacity.value =
        0.26 * (0.9 + 0.1 * Math.sin(elapsed * 0.55 + 1.4));

      coronaSprites.forEach((entry) => {
        const pulse =
          1 + Math.sin(elapsed * 0.52 + entry.phase) * 0.035 + Math.sin(elapsed * 0.21 + entry.phase * 1.7) * 0.018;
        entry.sprite.scale.setScalar(entry.baseScale * pulse);
        entry.sprite.material.opacity =
          entry.baseOpacity * (0.92 + 0.08 * Math.sin(elapsed * 0.7 + entry.phase));
      });

      sunRays.forEach((entry, index) => {
        entry.sprite.material.rotation = elapsed * entry.spin;
        entry.sprite.scale.setScalar(
          entry.baseScale * (1 + 0.045 * Math.sin(elapsed * 0.42 + index)),
        );
        entry.sprite.material.opacity =
          entry.baseOpacity * (0.82 + 0.18 * Math.sin(elapsed * 0.61 + index * 1.7));
      });

      solarFlares.forEach((entry) => {
        const angle = entry.angle + elapsed * entry.speed;
        entry.sprite.position.set(
          Math.cos(angle) * entry.radius,
          Math.sin(angle) * entry.radius,
          0.4,
        );
        const pulse = 0.8 + 0.35 * Math.sin(elapsed * 0.9 + entry.phase);
        entry.sprite.scale.setScalar(entry.baseScale * pulse);
        entry.sprite.material.opacity = entry.baseOpacity * (0.55 + 0.45 * pulse);
      });

      starField.rotation.y = elapsed * 0.0015;
      bandField.rotation.y = elapsed * 0.0011;

      nebulaSprites.forEach((sprite, index) => {
        sprite.material.opacity =
          (index === 0 ? 0.12 : index === 1 ? 0.1 : index === 2 ? 0.075 : 0.09) *
          (0.9 + 0.1 * Math.sin(elapsed * 0.18 + index * 1.3));
      });

      saturn.group.rotation.z = -0.12 + Math.sin(elapsed * 0.07) * 0.03;

      earthWorldPosition
        .copy(earthSystem.position)
        .applyEuler(orbitSystem.rotation)
        .add(orbitSystem.position);
      sunDirection.value.copy(sunGroup.position).sub(earthWorldPosition).normalize();
    };

    const render = () => {
      renderer.render(scene, camera);
    };

    const animate = (now: number) => {
      const delta = Math.min((now - lastFrameTime) / 1000, 0.05);
      lastFrameTime = now;
      elapsedTime += delta;
      updateScene(elapsedTime, delta);
      render();
      animationFrame = requestAnimationFrame(animate);
    };

    const start = () => {
      if (running) return;
      running = true;
      lastFrameTime = performance.now();
      animationFrame = requestAnimationFrame(animate);
    };

    const stop = () => {
      if (!running) return;
      running = false;
      cancelAnimationFrame(animationFrame);
      animationFrame = 0;
    };

    const renderStatic = () => {
      updateScene(0, 0.016);
      render();
    };

    const handleResize = () => {
      updateLayout();
      if (reducedMotion) renderStatic();
    };

    const handlePointerMove = (event: PointerEvent) => {
      pointerTarget.x = (event.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2;
      pointerTarget.y = (event.clientY / Math.max(window.innerHeight, 1) - 0.5) * 2;
    };

    const handleMotionChange = () => {
      reducedMotion = motionQuery.matches;

      if (reducedMotion) {
        stop();
        pointerTarget.set(0, 0);
        renderStatic();
      } else {
        start();
      }
    };

    window.addEventListener("resize", handleResize, { passive: true });
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    motionQuery.addEventListener("change", handleMotionChange);

    const themeObserver = new MutationObserver(() => {
      renderer.setClearColor(getClearColor(), 1);
      if (reducedMotion) renderStatic();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "data-theme"],
    });

    updateLayout();

    if (reducedMotion) {
      renderStatic();
    } else {
      start();
    }

    return () => {
      stop();
      themeObserver.disconnect();
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("pointermove", handlePointerMove);
      motionQuery.removeEventListener("change", handleMotionChange);
      disposeScene(scene);
      glowTexture.dispose();
      sunRayTexture.dispose();
      earthTextures.day.dispose();
      earthTextures.night.dispose();
      earthTextures.bump.dispose();
      earthTextures.specular.dispose();
      earthTextures.clouds.dispose();
      moonTextures.color.dispose();
      moonTextures.bump.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      style={{ zIndex: 0 }}
    >
      <canvas
        ref={canvasRef}
        className="block h-full w-full opacity-[0.18] dark:opacity-100"
      />
      <div
        className="pointer-events-none absolute inset-0 hidden dark:block"
        style={{
          backgroundImage:
            "radial-gradient(125% 100% at 50% 35%, rgba(6,8,20,0.28) 0%, rgba(6,8,20,0.58) 62%, rgba(6,8,20,0.82) 100%)",
        }}
      />
    </div>
  );
}
