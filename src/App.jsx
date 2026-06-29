import { useEffect, useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import "./App.css";

function App() {
  const [currentUrl, setCurrentUrl] = useState("");

  useEffect(() => {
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
            alt="Logotipo CypherLock"
          />
          <h1>CypherLock</h1>
          <p className="subtitulo">Sistema Inteligente de Control de Acceso</p>
        </header>

        <section className="card-body">
          <p className="descripcion">
            Escanea el código QR con tu celular para descargar la aplicación
          </p>

          {currentUrl && (
            <div className="qr-container">
              <QRCodeSVG
                value={currentUrl}
                size={195}
                bgColor="#F1F5F9"
                fgColor="#0F172A"
                level="H"
              />
            </div>
          )}
        </section>

        <footer className="card-footer">
          <button onClick={descargarAPK} className="btn-descarga">
            Descargar APK
          </button>
        </footer>
      </article>
    </main>
  );
}

export default App;