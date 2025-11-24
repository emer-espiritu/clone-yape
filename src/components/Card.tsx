import styles from "./Card.module.css";

export interface CarData {
  amount: string;
  name: string;
  date: string;
  time: string;
  phone: string;
  destination: string;
}

interface CardProps {
  data: CarData;
  onClose: () => void;
}

function generateOperationNumber(): string {
  const num = Math.floor(10000000 + Math.random() * 90000000);
  return String(num);
}

const generatedSecurityCode = Math.floor(100 + Math.random() * 900)
  .toString()
  .split("");

const Card = ({ data, onClose }: CardProps) => {
  const { amount, name, date, time, phone, destination } = data;

  const formatDate = (input: string) => {
    const fecha = new Date(input);
    return fecha
      .toLocaleDateString("es-PE", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      })
      .replace(".", "."); // mantiene "dic."
  };

  const formatTime = (input: string) => {
    const fecha = new Date(`1970-01-01T${input}`);
    return fecha
      .toLocaleTimeString("es-PE", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      })
      .replace("a. m.", "a.m.")
      .replace("p. m.", "p.m.");
  };
  const maskPhone = (phone: string) => {
    // elimina espacios por si acaso
    const clean = phone.replace(/\s+/g, "");

    const last3 = clean.slice(-3); // últimos 3 dígitos
    return `*** *** ${last3}`;
  };
  const operationNumber = generateOperationNumber();
  return (
    <div className={styles.page}>
      {/* background image (screenshot) */}
      <button className={styles.btnClose} onClick={onClose}>
        X
      </button>
      <img
        src={"./yape.png"}
        alt="receipt background"
        className={styles.bgImage}
      />

      {/* overlay card that recreates the receipt look */}
      <div className={styles.card}>
        <div className={styles.containerText}>
          <h1 className={styles.title}>¡Yapeaste!</h1>
          <p className={styles.compartir}>
            <i className="fa-solid fa-share-nodes"></i>Compartir
          </p>
        </div>

        <section className={styles.amountSection}>
          <div className={styles.currency}>
            <h2>S/</h2>
          </div>
          <div className={styles.amount}>{amount}</div>
        </section>

        <h2 className={styles.name}>{name}</h2>

        <div className={styles.meta}>
          <span>
            <i className="fa-regular fa-calendar"></i>
            {formatDate(date)}
          </span>
          <span>|</span>
          <span>
            <i className="fa-regular fa-clock"></i>
            {formatTime(time)}
          </span>
        </div>

        <hr />

        {destination !== "Plin" && (
          <>
            <div className={styles.securityRow}>
              <div className={styles.securityLabel}>
                CÓDIGO DE SEGURIDAD <span className={styles.labelIcon}>¡</span>
              </div>
              <div className={styles.codes}>
                {generatedSecurityCode.map((digit, i) => (
                  <div key={i} className={styles.codeBox}>
                    {digit}
                  </div>
                ))}
              </div>
            </div>
            <hr />
          </>
        )}
        <div className={styles.txData}>
          <h3>DATOS DE LA TRANSACCIÓN</h3>
          <div className={styles.txRow}>
            <div>Nro. de celular</div>
            <div>{maskPhone(phone)}</div>
          </div>
          <div className={styles.txRow}>
            <div>Destino</div>
            <div>{destination}</div>
          </div>
          <div className={styles.txRow}>
            <div>Nro. de operación</div>
            <div>{operationNumber}</div>
          </div>
        </div>
      </div>
      <button className={styles.btn}>
        <i className="fa-regular fa-paper-plane"></i>Nuevo Yapeo
      </button>
      <p>
        <i className="fa-solid fa-headset"></i>
        Necesito ayuda
      </p>
    </div>
  );
};

export default Card;
