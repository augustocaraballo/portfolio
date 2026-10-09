import type { ComponentProps } from "react";

/**
 * Images in production notes are storyboards that are not in the repo on
 * purpose: in development they show as their file name, not as broken images.
 * Every real image on the site goes through <Visual> and the registry, so a
 * Markdown image only exists inside notes (remarkVisuals will enforce it).
 */
export function NoteImage({ src, alt }: ComponentProps<"img">) {
  const name =
    typeof src === "string"
      ? decodeURIComponent(src.split("/").at(-1) ?? "")
      : "";
  return <code>{name || alt}</code>;
}
