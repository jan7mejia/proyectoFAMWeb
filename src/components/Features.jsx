function Features() {
  const features = [
    {
      icon: "bi-qr-code-scan",
      title: "Pago con QR"
    },
    {
      icon: "bi-wallet2",
      title: "Recarga de Saldo"
    },
    {
      icon: "bi-clock-history",
      title: "Historial"
    },
    {
      icon: "bi-shield-check",
      title: "Seguridad"
    },
    {
      icon: "bi-bus-front",
      title: "Gestión Vehicular"
    },
    {
      icon: "bi-people",
      title: "Usuarios"
    }
  ]

  return (
    <section id="caracteristicas">

      <div className="container">

        <h2 className="section-title text-center">
          Características Principales
        </h2>

        <div className="row">

          {features.map((item, index) => (

            <div
              className="col-md-4 mb-4"
              key={index}
            >

              <div className="card custom-card shadow h-100">

                <div className="card-body text-center p-4">

                  <i
                    className={`${item.icon} feature-icon`}
                  ></i>

                  <h4 className="mt-4">
                    {item.title}
                  </h4>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  )
}

export default Features