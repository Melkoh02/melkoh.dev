import type { Project } from "../data/projects";

const started = new Set<string>();

/** Starts loading a project's pictures when it looks about to be opened. */
export default function preloadPictures({ gallery }: Project) {
  for (const { src } of gallery.images) {
    if (started.has(src)) continue;
    started.add(src);
    new Image().src = src;
  }
}
