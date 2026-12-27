import type { ReposPage } from "../lib/github-types";

type EmptyPageMessageProps = {
  page: number;
  onPage: (n: number) => void;
};
export function EmptyPageMessage({ page, onPage }: EmptyPageMessageProps) {
  return (
    <>
      <p>No repositories on page {page}.</p>
      <button type="button" onClick={() => onPage(1)}>
        Go to page 1
      </button>
    </>
  );
}
