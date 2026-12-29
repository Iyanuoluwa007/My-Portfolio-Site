// Live open-source figures for the Recognition section.
//
// Source: data/open-source.json in the GitHub profile repository, rewritten
// every day by its "Update open-source stats" workflow, which also updates the
// profile README. Reading that file (instead of calling the GitHub API from
// here) keeps the website and README in step and needs no API token.
//
// The page is revalidated at most once a day, so new figures appear within a
// day of the workflow committing them. Any failure falls back to the figures
// in src/data/recognition.js.

import { openSourceFallback } from "@/data/recognition";

const STATS_URL =
  "https://raw.githubusercontent.com/Iyanuoluwa007/Iyanuoluwa007/main/data/open-source.json";
const ONE_DAY = 60 * 60 * 24;

const isCount = (n) => Number.isInteger(n) && n > 0;

export async function getOpenSourceStats() {
  try {
    const res = await fetch(STATS_URL, { next: { revalidate: ONE_DAY } });
    if (!res.ok) return openSourceFallback;
    const data = await res.json();

    const mergedIn = (repo) => data.repos?.find((r) => r.repo === repo)?.merged;
    const live = {
      updated: typeof data.updated === "string" ? data.updated : undefined,
      totalMerged: data.totalMerged,
      totalRepos: data.totalRepos,
      supervisionMerged: mergedIn("roboflow/supervision"),
      skfolioMerged: mergedIn("skfolio/skfolio"),
      supervisionStars: data.stars?.["roboflow/supervision"],
      claudeMemStars: data.stars?.["thedotmack/claude-mem"],
    };

    // Keep each fallback value unless the live one is valid.
    const merged = { ...openSourceFallback };
    for (const [key, value] of Object.entries(live)) {
      if (key === "updated" ? Boolean(value) : isCount(value)) merged[key] = value;
    }
    return merged;
  } catch {
    return openSourceFallback;
  }
}
