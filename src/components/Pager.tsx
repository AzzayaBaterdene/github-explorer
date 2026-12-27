type PagerProps = {
  page: number;
  last: number;
  hasNext: boolean;
  busy: boolean;
  onPage: (n: number) => void; //goTo
};

export function Pager({ page, last, hasNext, busy, onPage }: PagerProps) {
  return (
    <nav aria-label="Repository pages">
      <button
        type="button"
        disabled={page <= 1}
        onClick={() => onPage(page - 1)}
      >
        Previous
      </button>
      <span aria-live="polite">
        Page {page} of {last}
      </span>
      <button
        type="button"
        disabled={!hasNext || busy}
        onClick={() => onPage(page + 1)}
      >
        Next
      </button>
    </nav>
  );
}
