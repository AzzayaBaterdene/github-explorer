export type Pagination = {
  next?: number;
  last?: number;
};

// output: { next: 2, last: 12 }
export function parseLinkHead(header: string | null): Pagination {
  if (!header) return {};
  const result: Pagination = {};
  for (const i of header.split(",")) {
    const match = i.match(/<([^>]+)>;\s*rel="(\w+)"/);
    if (!match) continue;
    const [, url, rel] = match;
    if (!url) continue;
    try {
      const page = Number(new URL(url).searchParams.get("page"));
      if (
        (rel === "next" || rel === "last") &&
        Number.isInteger(page) &&
        page > 0
      ) {
        result[rel] = page;
      }
    } catch {
      continue;
    }
  }
  return result;
}
