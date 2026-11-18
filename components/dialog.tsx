"use client";
import { ReactNode, Ref, useImperativeHandle, useRef } from "react";

export interface DialogActions {
  open: () => void;
  close: () => void;
}

interface DialogProps {
  trigger: ReactNode;
  children?: ReactNode;
  onClose?: () => void;
  ref: Ref<DialogActions>;
}

export default function Dialog(dialog: DialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  useImperativeHandle(dialog.ref, () => ({
    open: () => dialogRef.current?.showModal(),
    close: () => dialogRef.current?.close(),
  }));

  return (
    <>
      <span onClick={() => dialogRef.current?.showModal()}>{dialog.trigger}</span>
      <dialog ref={dialogRef} className="relative m-auto p-4 rounded min-w-xl">
        <button
          type="button"
          onClick={() => {
            dialogRef.current?.close();
            dialog.onClose?.();
          }}
          className="absolute top-0 right-0 w-6 h-6"
        >
          x
        </button>
        {dialog.children}
      </dialog>
    </>
  );
}
