// each card needs a button that opens the modal.
// What it's for: opening and closing the modal from any card.
// Why it's needed: without its own component, the open state and modal would end up in RepoCard and in every page that shows cards

import { useState } from "react";
import type { RepoCardData } from "../lib/github-types";
import { Modal } from "./Modal";
import { RepoQuickView } from "./RepoQuickView";

export function QuickViewButton({ repo }: { repo: RepoCardData }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        aria-label={`Quick view of ${repo.full_name}`}
        onClick={() => setOpen(true)}
      >
        Quick view
      </button>
      <Modal open={open} onClose={() => setOpen(false)} title={repo.full_name}>
        {open && <RepoQuickView fullName={repo.full_name} />}
      </Modal>
    </>
  );
}
