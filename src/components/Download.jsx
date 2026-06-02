function Download() {
  return (
    <section
      id="descarga"
      className="dark-section text-center"
    >
      <div className="container">

        <h2 className="mb-4">
          Descarga PayBus
        </h2>

        <p className="lead">
          Obtén la aplicación oficial y
          comienza a utilizar el sistema
          de pago electrónico para transporte público.
        </p>

        <div className="my-4">
          <i
            className="bi bi-download"
            style={{
              fontSize: "90px"
            }}
          ></i>
        </div>

        <a
          href="/paybus.apk"
          download
          className="btn btn-light btn-lg"
        >
          Descargar APK
        </a>

      </div>
    </section>
  );
}

export default Download;