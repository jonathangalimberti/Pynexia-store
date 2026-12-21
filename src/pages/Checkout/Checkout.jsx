import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import "./Checkout.css";

function Checkout() {
  const { state } = useCart();

  const subtotal = state.items.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  return (
    <section className="checkout-section">
      <h1>Order summary</h1>

      {state.items.length === 0 ? (
        <div>
          <p>Your cart is empty.</p>
          <Link to="/">Back to store</Link>
        </div>
      ) : (
        <>
          <div className="checkout-items">
            {state.items.map((product) => (
              <div className="checkout-item" key={product.id}>
                <div className="checkout-item-image">
                  <img src={product.image} alt={product.name} />
                </div>

                <div className="checkout-item-details">
                  <h3>{product.name}</h3>
                  <p>Quantity: {product.quantity}</p>
                  <p>Unit price: ${product.price.toFixed(2)}</p>
                  <strong>
                    ${(product.price * product.quantity).toFixed(2)}
                  </strong>
                </div>
              </div>
            ))}
          </div>

          <div className="checkout-total">
            <span>Total</span>
            <strong>${subtotal.toFixed(2)}</strong>
          </div>

          <Link to="/checkout/form" className="checkout-continue">
            Continue to payment
          </Link>
        </>
      )}
    </section>
  );
}

export default Checkout;