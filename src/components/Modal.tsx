import { useEffect, useRef, type ReactNode } from 'react';

interface Props {
  labelledBy: string;
  onClose: () => void;
  children: ReactNode;
}

/** Native <dialog>: focus trap, Escape to close and focus return come from the browser. */
export function Modal({ labelledBy, onClose, children }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    const handler = () => closeRef.current();
    dialog.addEventListener('close', handler);
    if (!dialog.open) dialog.showModal();
    return () => {
      dialog.removeEventListener('close', handler);
      if (dialog.open) dialog.close();
    };
  }, []);

  return (
    <dialog
      ref={ref}
      className="modal"
      aria-labelledby={labelledBy}
      onClick={(e) => e.target === e.currentTarget && ref.current?.close()}
    >
      <div className="modal__body">{children}</div>
    </dialog>
  );
}
