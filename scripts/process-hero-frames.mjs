#!/usr/bin/env node
/**
 * FFmpeg Hero Video -> Scroll-Controlled WebP Frame Sequence Pipeline
 * Usage: node scripts/process-hero-frames.mjs <input-video-path> [fps=18]
 *
 * Outputs:
 *  - public/hero-frames/desktop/frame-0001.webp ... (1280px wide, q=82)
 *  - public/hero-frames/mobile/frame-0001.webp ... (720px wide, q=78)
 *  - public/hero-frames/poster.webp (first frame high-quality poster)
 *  - public/hero-frames/manifest.json
 */

import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const inputVideo = process.argv[2];
const fps = Number(process.argv[3] || 18);

if (!inputVideo) {
  console.error('Usage: node scripts/process-hero-frames.mjs <input-video-path> [fps=18]');
  process.exit(1);
}

const resolvedInput = path.resolve(inputVideo);
if (!fs.existsSync(resolvedInput)) {
  console.error(`Input video not found: ${resolvedInput}`);
  process.exit(1);
}

const outBase = path.resolve('public/hero-frames');
const desktopDir = path.join(outBase, 'desktop');
const mobileDir = path.join(outBase, 'mobile');

fs.mkdirSync(desktopDir, { recursive: true });
fs.mkdirSync(mobileDir, { recursive: true });

console.log(`Extracting desktop WebP frames at ${fps} fps...`);
execFileSync(
  'ffmpeg',
  [
    '-y',
    '-i',
    resolvedInput,
    '-vf',
    `fps=${fps},scale=1280:-1:flags=lanczos`,
    '-c:v',
    'libwebp',
    '-quality',
    '82',
    '-compression_level',
    '4',
    path.join(desktopDir, 'frame-%04d.webp'),
  ],
  { stdio: 'inherit' }
);

console.log(`Extracting mobile WebP frames at ${fps} fps...`);
execFileSync(
  'ffmpeg',
  [
    '-y',
    '-i',
    resolvedInput,
    '-vf',
    `fps=${fps},scale=720:-1:flags=lanczos`,
    '-c:v',
    'libwebp',
    '-quality',
    '78',
    '-compression_level',
    '4',
    path.join(mobileDir, 'frame-%04d.webp'),
  ],
  { stdio: 'inherit' }
);

const firstDesktop = path.join(desktopDir, 'frame-0001.webp');
const posterPath = path.join(outBase, 'poster.webp');
if (fs.existsSync(firstDesktop)) {
  fs.copyFileSync(firstDesktop, posterPath);
}

const desktopFrames = fs
  .readdirSync(desktopDir)
  .filter((f) => f.endsWith('.webp'))
  .sort();

const manifest = {
  totalFrames: desktopFrames.length,
  fps,
  format: 'webp',
  desktop: {
    width: 1280,
    height: 720,
    frameUrlPattern: '/hero-frames/desktop/frame-{index}.webp',
  },
  mobile: {
    width: 720,
    height: 405,
    frameUrlPattern: '/hero-frames/mobile/frame-{index}.webp',
  },
  posterUrl: '/hero-frames/poster.webp',
  generatedAt: new Date().toISOString(),
};

fs.writeFileSync(path.join(outBase, 'manifest.json'), JSON.stringify(manifest, null, 2));
console.log(`Done! Generated ${desktopFrames.length} frames and manifest.json.`);
