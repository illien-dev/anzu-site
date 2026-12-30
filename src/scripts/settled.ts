// The opening text comes first: the demo (its WebAssembly is most of what the page
// downloads) and the request to GitHub wait until it is in place, so they never compete
// with it for the network or the processor.

let pending: Promise<void> | undefined;

/** Resolves once the lead of the hero has finished its entrance and is painted. */
export function settled(): Promise<void> {
  pending ??= Promise.allSettled(
    (document.querySelector("[data-lead]")?.getAnimations?.() ?? []).map((animation) => animation.finished),
  ).then(() => new Promise((resolve) => requestAnimationFrame(() => setTimeout(resolve))));
  return pending;
}
