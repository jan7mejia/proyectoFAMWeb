import React from 'react';
// Importa tu imagen de QR desde la carpeta assets
import qrImage from '../assets/qr-code.png'; 

function Download() {
  return (
    <section id="descarga" className="dark-section text-center py-5">
      <div className="container">
        <h2 className="mb-4">Descarga PayBus</h2>
        
        <p className="lead">
          Obtén la aplicación oficial y comienza a utilizar el sistema 
          de pago electrónico para transporte público.
        </p>

        {/* Icono de descarga */}
        <div className="my-4">
          <i className="bi bi-download" style={{ fontSize: "70px" }}></i>
        </div>

        {/* Botón de descarga */}
        <div className="mb-5">
          <a
            href="https://expo.dev/accounts/jan777/projects/TransporteCbbaApp/builds/4dd243a8-1e35-49dc-9b9f-5b3e8a8dec8f"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary btn-lg"
          >
            Descargar APK para Android
          </a>
        </div>

        {/* Sección del QR */}
        <div className="mt-4">
          <p>O escanea este código QR con tu celular:</p>
          <img 
            src={qrImage} 
            alt="Código QR para descargar la App" 
            style={{ width: "200px", height: "200px", border: "5px solid white" }} 
          />
        </div>

      </div>
    </section>
  );
}

export default Download;