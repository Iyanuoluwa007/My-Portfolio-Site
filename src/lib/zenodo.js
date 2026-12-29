// Live view and download totals for the technical reports on Zenodo.
// If any report cannot be read, the last known totals are used for all of
// them, so the page never shows a partial sum.

import { publications, zenodoFallback } from "@/data/publications";

const ONE_HOUR = 60 * 60;

export async function getZenodoStats() {
  try {
    const stats = await Promise.all(
      publications.map(async ({ zenodoUrl }) => {
        const id = zenodoUrl.split("/").pop();
        const res = await fetch(`https://zenodo.org/api/records/${id}`, {
          next: { revalidate: ONE_HOUR },
          signal: AbortSignal.timeout(8000),
        });
        if (!res.ok) throw new Error(`Zenodo ${id}: ${res.status}`);
        const { views, downloads } = (await res.json()).stats;
        if (!Number.isInteger(views) || !Number.isInteger(downloads)) {
          throw new Error(`Zenodo ${id}: no totals`);
        }
        return { views, downloads };
      })
    );
    return {
      views: stats.reduce((sum, s) => sum + s.views, 0),
      downloads: stats.reduce((sum, s) => sum + s.downloads, 0),
    };
  } catch {
    return zenodoFallback;
  }
}
