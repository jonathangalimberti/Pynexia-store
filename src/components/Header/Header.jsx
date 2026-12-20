import "./Header.css";

function Header() {
  return (
    <header className="header-custom">
      <section className="container-fluid">
        <nav className="navbar navbar-expand-lg bg-white border-bottom header-navbar">
          <div className="container-fluid">
            <a className="navbar-brand header-logo" href="/">
              Pynexia Store
            </a>
            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarNav"
              aria-controls="navbarNav"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <span className="navbar-toggler-icon"></span>
            </button>
            <div
              className="collapse navbar-collapse justify-content-end"
              id="navbarNav"
            >
              <ul className="navbar-nav">
                <li className="nav-item">
                  <a className="nav-link active" aria-current="page" href="#">
                    Home
                  </a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="#">
                    Products
                  </a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="#">
                    About
                  </a>
                </li>
                <li className="nav-item">
                  <button
                    type="button"
                    className="btn header-cart"
                    aria-label="Open shopping cart"
                  >
                    🛒<span>0</span>
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </nav>
      </section>
    </header>
  );
}

export default Header;
