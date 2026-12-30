// The latest release, asked while the site is built. It uses node:https without a
// shared agent, so the socket closes with the answer: a socket that fetch keeps open
// makes Node and Bun on Windows crash when the build exits.

import { get } from "node:https";
import { parseFeed, parseRelease, type Release } from "./release";

const API = "https://api.github.com/repos/illien-dev/anzu/releases/latest";
// GitHub answers its API 60 times an hour to each address, and the machines that build the
// site share theirs. The feed of releases has no such limit.
const FEED = "https://github.com/illien-dev/anzu/releases.atom";

let pending: Promise<Release | null> | undefined;

/** The latest release, or null when GitHub does not answer in time. Asked once per build. */
export function releaseAtBuild(): Promise<Release | null> {
  pending ??= ask(API, (body) => parseRelease(JSON.parse(body))).then((release) => release ?? ask(FEED, parseFeed));
  return pending;
}

function ask(url: string, parse: (body: string) => Release | null): Promise<Release | null> {
  return new Promise((resolve) => {
    const request = get(
      url,
      { agent: false, timeout: 5000, headers: { "User-Agent": "anzu-site" } },
      (response) => {
        if (response.statusCode !== 200) {
          response.resume();
          resolve(null);
          return;
        }
        let body = "";
        response.setEncoding("utf8");
        response.on("data", (chunk: string) => (body += chunk));
        response.on("end", () => {
          try {
            resolve(parse(body));
          } catch {
            resolve(null);
          }
        });
      },
    );
    request.on("timeout", () => request.destroy());
    request.on("error", () => resolve(null));
  });
}
