// Names the latest release under the download buttons, if it is newer than the build.

import { fetchRelease, releaseLabel } from "./release";
import { settled } from "./settled";

const notes = document.querySelectorAll<HTMLElement>("[data-release]");
if (notes.length > 0) {
  settled()
    .then(fetchRelease)
    .then((release) => {
      if (!release) return;
      for (const note of notes) {
        note.textContent = releaseLabel(release, note.dataset.prefix ?? "", note.dataset.locale ?? "en");
        note.classList.remove("invisible");
      }
    });
}
