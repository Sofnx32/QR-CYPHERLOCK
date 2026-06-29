import { useEffect, useState } from "react";
import { QRCodeSVG } from "qrcode.react"; // Librería ligera y limpia para QR
import "./App.css";

function App() {
  const [currentUrl, setCurrentUrl] = useState("");

  useEffect(() => {
    // Detecta la URL actual del servidor (ej: https://tudominio.com/app-debug.apk)
    const originalUrl = window.location.origin + "/app-debug.apk";
    setCurrentUrl(originalUrl);
  }, []);

  const descargarAPK = () => {
    const link = document.createElement("a");
    link.href = "/app-debug.apk";
    link.download = "CypherLock-debug.apk";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <main className="container">
      <article className="card">
        <header className="card-header">
          <img
            src="/logo_cypherlock.png"
            className="logo"
            alt="Logotipo oficial de CypherLock"
            loading="eager"
          />
          <h1>CypherLock</h1>
          <p className="subtitulo">Sistema Inteligente de Control de Acceso</p>
        </header>

        <section className="card-body">
          <p className="descripcion">
            Escanea el código QR con tu celular para descargar directamente la app, 
            o usa el botón si estás navegando desde tu móvil.
          </p>

          {/* Sección del Código QR */}
          {currentUrl && (
            <div className="qr-container">
              <QRCodeSVG 
                value={currentUrl} 
                size={160} 
                bgColor={"#1E293B"} // Combina con el fondo de la tarjeta
                fgColor={"#FFFFFF"} // QR Blanco para alto contraste
                level={"H"} // Alta tolerancia a errores
              />
            </div>
          )}
        </section>

        <footer className="card-footer">
          <button
            onClick={descargarAPK}
            className="btn-descarga"
            aria-label="Descargar archivo APK de CypherLock"
          >
            Descargar APK
          </button>
        </footer>
      </article>
    </main>
  );
}

export default App;