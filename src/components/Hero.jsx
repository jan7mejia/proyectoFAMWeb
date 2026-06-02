function Hero() {
  return (
    <section
      id="inicio"
      className="text-white d-flex align-items-center"
      style={{
        minHeight: "100vh",
        backgroundImage:
          "linear-gradient(rgba(30,58,95,.85), rgba(68,84,106,.85)), url('https://images.unsplash.com/photo-1494515843206-f3117d3f51b7?auto=format&fit=crop&w=1800&q=80')",
        backgroundSize: "cover",
        backgroundPosition: "center"
      }}
    >
      <div className="container">

        <div className="row align-items-center">

          <div className="col-lg-6">

            <img
              src="/logo.png"
              alt="PayBus"
              className="logo-paybus mb-4"
            />

            <h1 className="display-2 fw-bold">
              PayBus
            </h1>

            <p className="lead fs-4">
              Sistema Inteligente de Pago
              Electrónico para Transporte Público
            </p>

            <a
              href="#descarga"
              className="btn btn-paybus me-3"
            >
              Descargar App
            </a>

            <a
              href="#registro"
              className="btn btn-outline-light"
            >
              Registrarse
            </a>

          </div>

          <div className="col-lg-6 text-center">

            <i
              className="bi bi-phone"
              style={{
                fontSize: "250px"
              }}
            ></i>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Hero;