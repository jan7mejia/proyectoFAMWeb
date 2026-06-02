function Registro() {
  return (
    <section
      id="registro"
      className="dark-section"
    >
      <div className="container">

        <h2 className="text-center mb-5">
          Registro de Usuario
        </h2>

        <div className="row justify-content-center">

          <div className="col-lg-10">

            <div className="card shadow-lg border-0 rounded-4">

              <div className="card-body p-5">

                <div className="row">

                  <div className="col-md-6 mb-3">
                    <label>Nombres</label>
                    <input
                      type="text"
                      className="form-control"
                    />
                  </div>

                  <div className="col-md-6 mb-3">
                    <label>Apellidos</label>
                    <input
                      type="text"
                      className="form-control"
                    />
                  </div>

                  <div className="col-md-6 mb-3">
                    <label>Cédula de Identidad</label>
                    <input
                      type="text"
                      className="form-control"
                    />
                  </div>

                  <div className="col-md-6 mb-3">
                    <label>Correo Electrónico</label>
                    <input
                      type="email"
                      className="form-control"
                    />
                  </div>

                  <div className="col-md-6 mb-3">
                    <label>Teléfono</label>
                    <input
                      type="text"
                      className="form-control"
                    />
                  </div>

                  <div className="col-md-6 mb-3">
                    <label>Fecha Nacimiento</label>
                    <input
                      type="date"
                      className="form-control"
                    />
                  </div>

                  <div className="col-md-6 mb-3">
                    <label>Tipo Usuario</label>

                    <select
                      className="form-select"
                    >
                      <option>Regular</option>
                      <option>Estudiante</option>
                      <option>Universitario</option>
                      <option>Adulto Mayor</option>
                    </select>
                  </div>

                  <div className="col-md-6 mb-3">
                    <label>Contraseña</label>
                    <input
                      type="password"
                      className="form-control"
                    />
                  </div>

                </div>

                <button
                  className="btn btn-primary w-100 mt-4"
                >
                  Registrarse
                </button>

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Registro;