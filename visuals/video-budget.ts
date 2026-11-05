import { readFileSync } from "node:fs";
import path from "node:path";

// The video budget (docs/ARCHITECTURE.md, section 9): what a body video may
// weigh, last and measure. Going over is a warning, never an error. The
// facts come from the MP4 itself, read box by box, with no dependency: its
// size on disk, the duration in `mvhd`, the width in the video track's
// `tkhd`, and whether any track handles sound.

export const videoBudget = {
  maxSeconds: 45,
  maxKBPerSecond: 150,
  maxBytes: 6 * 1024 * 1024,
  maxWidth: 1600,
  /** Covers run the window's full width: at 1600 px they would look soft on a retina screen. */
  maxCoverWidth: 2560,
} as const;

/** Every MP4 of a video asset: its own and, for a cover per theme, the dark one. */
export function videoFiles(video: {
  mp4: string;
  dark?: { mp4: string };
}): string[] {
  return video.dark ? [video.mp4, video.dark.mp4] : [video.mp4];
}

/** From this length on, a video that starts on its own needs a pause button (WCAG 2.2.2). */
export const pauseAfterSeconds = 5;

export type VideoFacts = {
  bytes: number;
  seconds: number;
  width: number;
  hasAudio: boolean;
};

type Box = { type: string; start: number; end: number };

/** The boxes between two offsets: type, where its content starts and its end. */
function* boxes(file: Buffer, from: number, to: number): Generator<Box> {
  let at = from;
  while (at + 8 <= to) {
    let size = file.readUInt32BE(at);
    const type = file.toString("latin1", at + 4, at + 8);
    let header = 8;
    if (size === 1) {
      size = Number(file.readBigUInt64BE(at + 8));
      header = 16;
    } else if (size === 0) {
      size = to - at;
    }
    if (size < header) return;
    yield { type, start: at + header, end: at + size };
    at += size;
  }
}

/** The first box along a path of types, such as moov › mvhd. */
function find(
  file: Buffer,
  from: number,
  to: number,
  types: string[],
): Box | undefined {
  for (const box of boxes(file, from, to)) {
    if (box.type !== types[0]) continue;
    if (types.length === 1) return box;
    const inner = find(file, box.start, box.end, types.slice(1));
    if (inner) return inner;
  }
  return undefined;
}

function readFacts(file: Buffer): VideoFacts {
  const moov = find(file, 0, file.length, ["moov"]);
  const mvhd = moov && find(file, moov.start, moov.end, ["mvhd"]);
  if (!moov || !mvhd) throw new Error("no es un MP4: le falta moov › mvhd");

  // Version 1 widens the times to 64 bits.
  const v1 = file[mvhd.start] === 1;
  const timescale = file.readUInt32BE(mvhd.start + (v1 ? 20 : 12));
  const duration = v1
    ? Number(file.readBigUInt64BE(mvhd.start + 24))
    : file.readUInt32BE(mvhd.start + 16);

  let width = 0;
  let hasAudio = false;
  for (const trak of boxes(file, moov.start, moov.end)) {
    if (trak.type !== "trak") continue;
    const hdlr = find(file, trak.start, trak.end, ["mdia", "hdlr"]);
    const handler =
      hdlr && file.toString("latin1", hdlr.start + 8, hdlr.start + 12);
    if (handler === "soun") hasAudio = true;
    if (handler !== "vide") continue;
    const tkhd = find(file, trak.start, trak.end, ["tkhd"]);
    // Width is a 16.16 fixed-point number after the matrix.
    if (tkhd)
      width =
        file.readUInt32BE(tkhd.start + (file[tkhd.start] === 1 ? 88 : 76)) >>>
        16;
  }

  return { bytes: file.length, seconds: duration / timescale, width, hasAudio };
}

const cache = new Map<string, VideoFacts>();

/** A video's facts, by its URL under public/ ("/media/case-1/x.mp4"). Read once per process. */
export function videoFacts(url: string): VideoFacts {
  const known = cache.get(url);
  if (known) return known;
  const file = readFileSync(path.join(process.cwd(), "public", url));
  const facts = readFacts(file);
  cache.set(url, facts);
  return facts;
}

/**
 * What a video goes over, as messages for the build and content:check. A
 * cover only differs in its width (maxCoverWidth).
 */
export function budgetWarnings(
  url: string,
  facts: VideoFacts,
  { cover = false }: { cover?: boolean } = {},
): string[] {
  const maxWidth = cover ? videoBudget.maxCoverWidth : videoBudget.maxWidth;
  const kb = facts.bytes / 1024;
  const perSecond = kb / facts.seconds;
  const warnings: string[] = [];
  if (facts.seconds > videoBudget.maxSeconds)
    warnings.push(
      `dura ${facts.seconds.toFixed(1)} s (máximo ${videoBudget.maxSeconds} s)`,
    );
  if (facts.bytes > videoBudget.maxBytes)
    warnings.push(
      `pesa ${(kb / 1024).toFixed(1)} MB (máximo ${videoBudget.maxBytes / 1024 / 1024} MB)`,
    );
  if (perSecond > videoBudget.maxKBPerSecond)
    warnings.push(
      `pesa ${Math.round(perSecond)} KB por segundo (máximo ${videoBudget.maxKBPerSecond})`,
    );
  if (facts.width > maxWidth)
    warnings.push(`mide ${facts.width} px de ancho (máximo ${maxWidth})`);
  if (facts.hasAudio)
    warnings.push("tiene pista de audio (se exporta sin ella)");
  return warnings.map((warning) => `${url}: ${warning}.`);
}
