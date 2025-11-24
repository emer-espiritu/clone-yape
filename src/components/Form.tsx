import { useRef, useState, type FormEvent } from "react";
import styles from "./Form.module.css";
import type { CarData } from "./Card";
import Modal from "./Modal";
import Card from "./Card";

const Form = () => {
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState<CarData | null>(null);

  const nameRef = useRef<HTMLInputElement>(null);
  const amountRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const dateRef = useRef<HTMLInputElement>(null);
  const timeRef = useRef<HTMLInputElement>(null);
  const destinationRef = useRef<HTMLSelectElement>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const name = nameRef.current?.value || "";
    const amount = amountRef.current?.value || "";
    const phone = phoneRef.current?.value || "";
    const date = dateRef.current?.value || "";
    const time = timeRef.current?.value || "";
    const destination = destinationRef.current?.value || "";

    setFormData({ name, amount, phone, date, time, destination });
    setOpen(true);
    e.currentTarget.reset();
  };

  return (
    <>
      <div className={styles.containerForm}>
        <form className={styles.form} onSubmit={handleSubmit}>
          <h1>Yapear Usuarios</h1>
          <label htmlFor="name">Nombre de Usuario</label>
          <input
            type="text"
            id="name"
            ref={nameRef}
            placeholder="Ingrese los datos del usuario"
            required
          />
          <label htmlFor="bankType">Tipo de Banco</label>
          <select id="bankType" ref={destinationRef} required>
            <option value="">Seleccione una opción</option>
            <option value="Yape">Yape</option>
            <option value="Plin">Plin</option>
          </select>
          <label htmlFor="amount">Monto ha yapear</label>
          <input
            type="text"
            id="amount"
            ref={amountRef}
            placeholder="Ingrese el monto"
            required
          />
          <label htmlFor="phone">Telefono</label>
          <input
            type="text"
            ref={phoneRef}
            id="phone"
            placeholder="Ingrese numero celular"
            required
          />
          <label htmlFor="date">Fecha</label>
          <input
            type="date"
            ref={dateRef}
            id="date"
            required
            placeholder="Ingrese la fecha"
          />
          <label htmlFor="time">Hora</label>
          <input type="time" ref={timeRef} id="time" required />

          <button type="submit">Yapear!</button>
        </form>
      </div>
      <Modal open={open}>
        {formData && <Card data={formData} onClose={() => setOpen(false)} />}
      </Modal>
    </>
  );
};

export default Form;
