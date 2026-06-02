function Benefits() {
  return (
    <section
      style={{
        background: "#f8fafc"
      }}
    >
      <div className="container">

        <h2 className="section-title text-center">
          ¿Por qué elegir PayBus?
        </h2>

        <div className="row text-center">

          <div className="col-md-3 mb-4">
            <i className="bi bi-lightning-charge-fill feature-icon"></i>
            <h5>Rápido</h5>
            <p>
              Pagos instantáneos en segundos.
            </p>
          </div>

          <div className="col-md-3 mb-4">
            <i className="bi bi-shield-lock-fill feature-icon"></i>
            <h5>Seguro</h5>
            <p>
              Protección de datos y transacciones.
            </p>
          </div>

          <div className="col-md-3 mb-4">
            <i className="bi bi-phone-fill feature-icon"></i>
            <h5>Digital</h5>
            <p>
              Todo desde tu dispositivo móvil.
            </p>
          </div>

          <div className="col-md-3 mb-4">
            <i className="bi bi-cash-coin feature-icon"></i>
            <h5>Económico</h5>
            <p>
              Reduce el uso de efectivo.
            </p>
          </div>

        </div>

      </div>
    </section>
  )
}

export default Benefits