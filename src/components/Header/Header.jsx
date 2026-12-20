import "./Header.css";

function Header() {
  return (
    <header className="header-custom">
        <nav className="navbar navbar-expand-lg header-navbar">
          <div className="container">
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
              <ul className="navbar-nav ">
                <li className="nav-item">
                  <a className="nav-link active" aria-current="page" href="/">
                    Home
                  </a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="#products">
                    Products
                  </a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="#about">
                    About
                  </a>
                </li>
                <li className="nav-item">
                  <button
                    type="button"
                    className="btn header-cart"
                    aria-label="Open shopping cart"
                  >
                    <span aria-hidden="true">🛒</span>
                    <span className="header-cart-count">0</span>
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </nav>
    </header>
  );
}

export default Header;
