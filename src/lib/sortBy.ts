// In, items: any read-only list. In, key: a real field of T, checked. In, dir: the direction, default "asc".
// Out: a new sorted array. The input isn't changed.
export function sortBy<T, K extends keyof T>(
  items: readonly T[],
  key: K,
  dir: "asc" | "desc" = "asc",
): T[] {
  return [...items].sort((a, b) => {
    // console.log("a, b: ", a, b);
    const aValue = a[key];
    // console.log("aValue: ", aValue);
    const bValue = b[key];
    // console.log("bValue: ", bValue);
    let comparison: number;

    if (aValue == null && bValue == null) return 0;
    if (aValue == null) return 1; // nulls last…
    if (bValue == null) return -1;

    if (typeof aValue === "string" && typeof bValue === "string") {
      comparison = aValue.localeCompare(bValue, "en", { sensitivity: "base" });
    } else if (typeof aValue === "number" && typeof bValue === "number") {
      comparison = aValue - bValue;
    } else {
      comparison = String(aValue).localeCompare(String(bValue), "en", {
        sensitivity: "base",
      });
    }

    return dir === "desc" ? -comparison : comparison;
  });
}

// const test = [{ d: "zeta" }, { d: null }];
// const test2 = [{ n: "Banana" }, { n: "Apple" }, { n: "cherry" }];
// console.log(sortBy(test2, "n", "desc"));
