import type { HTMLAttributes, ReactNode, MouseEvent } from "react";
import styles from "./Modal.module.css";

interface ModalProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  open: boolean;
}
const Modal = ({ children, open, ...props }: ModalProps) => {
  if (!open) return null;

  const handleContainerClick = (e: MouseEvent<HTMLDivElement>) => {
    e.stopPropagation(); // evita cerrar si haces click dentro del modal
  };
  return (
    <div className={styles.container} {...props}>
      <div className={styles.modal} onClick={handleContainerClick}>
        {children}
      </div>
    </div>
  );
};

export default Modal;
