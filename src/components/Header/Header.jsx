import "./Header.css";
import { useCart } from "../../context/CartContext";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import Offcanvas from "bootstrap/js/dist/offcanvas";

function Header() {
  const navigate = useNavigate();
  const location = useLocation();
  const isHomePage = location.pathname === "/";
  const { state, increaseQuantity, decreaseQuantity, removeItem, clearCart } =
    useCart();

  useEffect(() => {
    if (location.pathname !== "/" || !location.hash) return;

    document.getElementById(location.hash.slice(1))?.scrollIntoView();
  }, [location.pathname, location.hash, location.key]);

  const totalItems = state.items.reduce(
    (total, item) => total + item.quantity,
    0,
  );

  const subtotal = state.items.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  return (
    <header className="header-custom">
      <nav className="navbar navbar-expand-lg header-navbar">
        <div className="container">
          <Link className="navbar-brand header-logo" to="/">
            Pynexia Store
          </Link>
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
                <Link
                  className={`nav-link${isHomePage ? " active" : ""}`}
                  aria-current={isHomePage ? "page" : undefined}
                  to="/"
                >
                  Home
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/#products">
                  Products
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/#about">
                  About
                </Link>
              </li>
              <li className="nav-item">
                <button
                  type="button"
                  className="btn header-cart"
                  data-bs-toggle="offcanvas"
                  data-bs-target="#cartOffcanvas"
                  aria-controls="cartOffcanvas"
                  aria-label={`Open shopping cart, ${totalItems} ${totalItems === 1 ? "item" : "items"}`}
                >
                  <span aria-hidden="true">🛒</span>
                  {totalItems > 0 && (
                    <span className="header-cart-count">{totalItems}</span>
                  )}
                </button>
              </li>
            </ul>
          </div>
        </div>
      </nav>
      <div
        className="offcanvas offcanvas-end"
        tabIndex="-1"
        id="cartOffcanvas"
        aria-labelledby="cartOffcanvasLabel"
      >
        <div className="offcanvas-header">
          <h5 className="offcanvas-title" id="cartOffcanvasLabel">
            Shopping Cart
          </h5>

          <button
            type="button"
            className="btn-close"
            data-bs-dismiss="offcanvas"
            aria-label="Close"
          ></button>
        </div>

        <div className="offcanvas-body cart-body">
          {state.items.length === 0 ? (
            <p>Your cart is empty</p>
          ) : (
            <>
              <div className="cart-items">
                {state.items.map((product) => (
                  <div className="cart-item" key={product.id}>
                    <div className="cart-item-image">
                      <img src={product.image} alt={product.name} />
                    </div>

                    <div className="cart-item-details">
                      <h6>{product.name}</h6>

                      <p>${product.price}</p>

                      <div className="cart-item-actions">
                        <div className="cart-quantity">
                          <button
                            type="button"
                            onClick={() => decreaseQuantity(product.id)}
                            aria-label={`Decrease quantity of ${product.name}`}
                          >
                            −
                          </button>

                          <span>{product.quantity}</span>

                          <button
                            type="button"
                            onClick={() => increaseQuantity(product.id)}
                            aria-label={`Increase quantity of ${product.name}`}
                          >
                            +
                          </button>
                        </div>

                        <button
                          type="button"
                          className="cart-remove"
                          onClick={() => removeItem(product.id)}
                          aria-label={`Remove ${product.name} from cart`}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="cart-footer">
                <button
                  type="button"
                  className="cart-clear"
                  onClick={clearCart}
                >
                  Clear cart
                </button>

                <div className="cart-subtotal">
                  <span>Subtotal</span>
                  <strong>${subtotal.toFixed(2)}</strong>
                </div>

                <Link
                  to="/checkout"
                  className="cart-checkout"
                  onClick={(event) => {
                    event.preventDefault();

                    const cartElement =
                      document.getElementById("cartOffcanvas");
                    const cartInstance = Offcanvas.getInstance(cartElement);

                    if (!cartInstance) {
                      navigate("/checkout");
                      return;
                    }

                    cartElement.addEventListener(
                      "hidden.bs.offcanvas",
                      () => navigate("/checkout"),
                      { once: true },
                    );

                    cartInstance.hide();
                  }}
                >
                  Proceed to checkout
                </Link>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

export default Header;
