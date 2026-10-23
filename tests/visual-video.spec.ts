import { expect, test, type Locator, type Page } from "@playwright/test";

// VisualVideo's controls (docs/ARCHITECTURE.md, section 9): the click on
// the video, the restart and pause buttons, their order and their names.
// c2-contexto-de-la-skill lasts 10 s, so it has controls;
// c1-estilos-vs-logica lasts 4 s, so it has none.

const long = {
  page: "/es/work/skill-de-marca",
  video: 'video[aria-label^="Aparecen una a una"]',
};
const short = {
  page: "/es/work/plantillas",
  video: 'video[aria-label^="Un iceberg"]',
};

/** The video brought on screen, once it plays on its own. */
async function playingVideo(page: Page, path: string, selector: string) {
  await page.goto(path);
  const video = page.locator(selector);
  await video.scrollIntoViewIfNeeded();
  await expect.poll(() => isPaused(video)).toBe(false);
  return video;
}

const isPaused = (video: Locator) =>
  video.evaluate((element: HTMLVideoElement) => element.paused);

const currentTime = (video: Locator) =>
  video.evaluate((element: HTMLVideoElement) => element.currentTime);

/** The video's own controls: in its frame, beside it. */
const controls = (video: Locator) =>
  video.locator("xpath=..").locator(".video-controls button");

/** A click in the middle of the video, away from the controls. */
const tap = (video: Locator) => video.click({ position: centre });
const centre = { x: 200, y: 200 };

test("tocar el video lo pausa y lo reanuda, y el botón cambia de nombre", async ({
  page,
}) => {
  const video = await playingVideo(page, long.page, long.video);
  const pause = controls(video).last();
  await expect(pause).toHaveAccessibleName("Pausar video");

  await tap(video);
  expect(await isPaused(video)).toBe(true);
  await expect(pause).toHaveAccessibleName("Reproducir video");

  await tap(video);
  await expect.poll(() => isPaused(video)).toBe(false);
  await expect(pause).toHaveAccessibleName("Pausar video");
});

test("la pausa por toque se respeta al salir y volver", async ({ page }) => {
  const video = await playingVideo(page, long.page, long.video);
  await tap(video);
  const pausedAt = await currentTime(video);

  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(500);
  await video.scrollIntoViewIfNeeded();
  await page.waitForTimeout(1500);

  expect(await isPaused(video)).toBe(true);
  expect(await currentTime(video)).toBe(pausedAt);
});

test("reiniciar vuelve a 0 y reproduce, aunque estuviera pausado", async ({
  page,
}) => {
  const video = await playingVideo(page, long.page, long.video);
  await expect.poll(() => currentTime(video)).toBeGreaterThan(1.5);
  await controls(video).last().click();
  expect(await isPaused(video)).toBe(true);

  await controls(video).first().click();
  expect(await currentTime(video)).toBeLessThan(0.5);
  await expect.poll(() => isPaused(video)).toBe(false);
  await expect(controls(video).last()).toHaveAccessibleName("Pausar video");
});

test("un clic en los botones no dispara también el toque del video", async ({
  page,
}) => {
  const video = await playingVideo(page, long.page, long.video);
  const [restart, pause] = [controls(video).first(), controls(video).last()];

  // If the click also reached the video, each one would undo itself.
  await pause.click();
  await page.waitForTimeout(300);
  expect(await isPaused(video)).toBe(true);

  await pause.click();
  await expect.poll(() => isPaused(video)).toBe(false);

  await restart.click();
  await page.waitForTimeout(300);
  expect(await isPaused(video)).toBe(false);
});

test("tocar un video de 5 s o menos no hace nada", async ({ page }) => {
  const video = await playingVideo(page, short.page, short.video);
  await expect(controls(video)).toHaveCount(0);
  await expect(video).not.toHaveCSS("cursor", "pointer");

  await tap(video);
  await page.waitForTimeout(300);
  expect(await isPaused(video)).toBe(false);
});

test("Tab va de reiniciar a pausa", async ({ page }) => {
  const video = await playingVideo(page, long.page, long.video);
  const [restart, pause] = [controls(video).first(), controls(video).last()];
  await expect(restart).toHaveAccessibleName("Reiniciar video");

  await restart.focus();
  await page.keyboard.press("Tab");
  await expect(pause).toBeFocused();
});

test("los nombres de los controles salen del idioma de la interfaz", async ({
  page,
}) => {
  const es = await playingVideo(page, long.page, long.video);
  await expect(controls(es).first()).toHaveAccessibleName("Reiniciar video");
  await expect(controls(es).last()).toHaveAccessibleName("Pausar video");

  // The case body falls back to Spanish in /en; the interface does not.
  const en = await playingVideo(page, "/en/work/brand-skill", long.video);
  await expect(controls(en).first()).toHaveAccessibleName("Restart video");
});

test("los controles van arriba a la derecha y en fila, reiniciar a la izquierda de pausa", async ({
  page,
}) => {
  const video = await playingVideo(page, long.page, long.video);
  const frame = (await video.boundingBox())!;
  const restart = (await controls(video).first().boundingBox())!;
  const pause = (await controls(video).last().boundingBox())!;

  // Pause in the corner, --spacing-inline (12 px) from the top and right.
  expect(Math.round(frame.x + frame.width - (pause.x + pause.width))).toBe(12);
  expect(Math.round(pause.y - frame.y)).toBe(12);
  // Restart in the same row, at its left, 8 px apart.
  expect(Math.round(restart.y)).toBe(Math.round(pause.y));
  expect(Math.round(pause.x - (restart.x + restart.width))).toBe(8);
  // Each control is a 32 px square.
  for (const box of [restart, pause]) {
    expect(Math.round(box.width)).toBe(32);
    expect(Math.round(box.height)).toBe(32);
  }
});
