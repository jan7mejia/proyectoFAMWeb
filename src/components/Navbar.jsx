function Navbar() {
  return (
    <nav
      className="navbar navbar-expand-lg navbar-dark sticky-top"
      style={{
        background:
          "linear-gradient(90deg,#1e3a5f,#44546a)"
      }}
    >
      <div className="container">

        <a
          className="navbar-brand fw-bold"
          href="#inicio"
        >
          <i className="bi bi-bus-front-fill me-2"></i>
          PayBus
        </a>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarPayBus"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div
          className="collapse navbar-collapse"
          id="navbarPayBus"
        >
          <ul className="navbar-nav ms-auto">

            <li className="nav-item">
              <a
                className="nav-link"
                href="#inicio"
              >
                Inicio
              </a>
            </li>

            <li className="nav-item">
              <a
                className="nav-link"
                href="#nosotros"
              >
                Nosotros
              </a>
            </li>

            <li className="nav-item">
              <a
                className="nav-link"
                href="#caracteristicas"
              >
                Características
              </a>
            </li>

            <li className="nav-item">
              <a
                className="nav-link"
                href="#descarga"
              >
                Descargar
              </a>
            </li>

            <li className="nav-item">
              <a
                className="nav-link"
                href="#creditos"
              >
                Créditos
              </a>
            </li>

          </ul>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;