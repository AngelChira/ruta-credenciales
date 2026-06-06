import { useRef, useState } from "react";
import "./App.css";

function App() {
  const [dni, setDni] = useState("");
  const [dniError, setDniError] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const inputRef = useRef(null);

  const construirEnlacePDF = (dniNumero) =>
    `https://sites.jne.gob.pe/logindnfpe/images/20260608_${dniNumero}` +
    "[R].pdf";

  const validarDni = (valorDni) => /^\d{8}$/.test(valorDni);

  const handleDniChange = (event) => {
    const valorLimpio = event.target.value.replace(/\D/g, "").slice(0, 8);
    setDni(valorLimpio);
    setDniError("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!validarDni(dni)) {
      setDniError("El DNI debe tener exactamente 8 digitos.");
      return;
    }

    setIsModalOpen(true);
  };

  const cerrarModal = () => {
    setIsModalOpen(false);
    inputRef.current?.focus();
  };

  const handleConfirmar = () => {
    const enlacePDF = construirEnlacePDF(dni);
    window.location.href = enlacePDF;
  };

  return (
    <main>
      <h1 className="titulo">Ruta Credenciales</h1>
      <p className="parrafo">Ingresa tu DNI para ver tu credencial</p>

      <form id="dniForm" noValidate onSubmit={handleSubmit}>
        <label className="dni-texto" htmlFor="dni">
          DNI:
        </label>
        <input
          ref={inputRef}
          className="dni-numero"
          type="tel"
          id="dni"
          name="dni"
          inputMode="numeric"
          pattern="[0-9]{8}"
          maxLength={8}
          value={dni}
          onChange={handleDniChange}
          required
        />
        <p id="dniError" className="error" aria-live="polite">
          {dniError}
        </p>
        <button type="submit">Ver Credencial</button>
      </form>

      <div
        id="confirmModal"
        className={`modal ${isModalOpen ? "abierto" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-hidden={!isModalOpen}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            cerrarModal();
          }
        }}
      >
        <div className="modal-contenido">
          <h2>Confirmar DNI</h2>
          <p>
            DNI ingresado: <strong id="dniConfirmado">{dni}</strong>
          </p>
          <div className="modal-botones">
            {/* <button id="btnSi" type="button" onClick={handleConfirmar}>
              Si
            </button> */}
            <a id="btnSi-enlace" href={construirEnlacePDF(dni)} target="_blank">
              Sí
            </a>
            <button id="btnNo" type="button" onClick={cerrarModal}>
              No
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}

export default App;
