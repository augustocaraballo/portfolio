import { NoteImage } from "@/components/visual/note-image";
import { Visual } from "@/components/visual/visual";

/** What each tag in the MDX renders as. Pages pass it to the compiled Content. */
export const mdxComponents = { Visual, img: NoteImage };
