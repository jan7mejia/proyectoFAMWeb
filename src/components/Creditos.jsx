function Creditos() {
  return (
    <section
      id="creditos"
      className="py-5"
      style={{
        backgroundColor: "#f8fafc"
      }}
    >
      <div className="container">

        <h2 className="section-title text-center">
          Equipo Dinamic
        </h2>

        <div className="row justify-content-center">

          <div className="col-lg-8">

            <div className="card shadow border-0">

              <div className="card-body p-5">

                <h4 className="text-center mb-4">
                  PayBus
                </h4>

                <p>
                  Sistema Inteligente de Pago
                  Electrónico para Transporte Público
                </p>

                <hr />

                <h5>Integrantes</h5>

                <ul className="list-group mt-3">

                  <li className="list-group-item">
                    Jan Alessi Mejia Chavez
                  </li>

                  <li className="list-group-item">
                    Jhonatan Jose Ramos Choque
                  </li>

                  <li className="list-group-item">
                    Andres Flabio Morales Flores
                  </li>

                  <li className="list-group-item">
                    Aaron Moises Mamani Teran
                  </li>

                </ul>

                <div className="mt-4">

                  <p>
                    <strong>Materia: </strong>
                    Aplicaciones Móviles I
                  </p>

                  <p>
                    <strong>Docente: </strong>
                    Mita Huanca Jose Abraham
                  </p>

                  <p>
                    <strong>Gestión: </strong>
                    2026
                  </p>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Creditos;