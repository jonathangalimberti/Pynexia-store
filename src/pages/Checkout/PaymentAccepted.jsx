import { useEffect } from "react";
import { Link, useNavigate, useOutletContext } from "react-router-dom";
import "./PaymentResult.css";

function PaymentAccepted() {
  const { isPaymentAccepted } = useOutletContext();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isPaymentAccepted) {
      navigate("/checkout", { replace: true });
    }
  }, [isPaymentAccepted, navigate]);

  if (!isPaymentAccepted) return null;

  return (
    <section className="payment-result">
      <h1>Payment successful!</h1>
      <p>
        Your order has been confirmed. Thank you for shopping with Pynexia
        Store.
      </p>
      <Link to="/" className="payment-result-button">
        Back to store
      </Link>
    </section>
  );
}

export default PaymentAccepted;
