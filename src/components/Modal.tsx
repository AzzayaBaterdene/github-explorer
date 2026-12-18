import React, { useEffect, useId, useRef } from "react";

type ModalProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
};
export function Modal({ open, onClose, title, children }: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const openerRef = useRef<HTMLElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      const active = document.activeElement;
      openerRef.current = active instanceof HTMLElement ? active : null;
      dialog.showModal(); //setting dialog -> true
    }

    if (!open && dialog.open) dialog.close(); // dialog -> false
  }, [open]);

  function handleClose() {
    // runs after the dialog has closed
    openerRef.current?.focus(); // focus back to the opener
    onClose();
  }

  return (
    <>
      {/* when this dialog has closed, call onClose */}
      {/* when the dialog's close event  fires, run the parent's function , which is setOpen(false) */}
      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        onClose={handleClose}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialogRef.current?.close();
        }}
        className="p-0 backdrop:bg-black/40"
      >
        <div className="p-6">
          <h2 id={titleId}>{title}</h2>
          {children}
          <button type="button" onClick={() => dialogRef.current?.close()}>
            Close
          </button>
        </div>
      </dialog>
    </>
  );
}
