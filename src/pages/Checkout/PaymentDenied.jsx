import { useEffect } from "react";
import { Link, useNavigate, useOutletContext } from "react-router-dom";
import "./PaymentResult.css";

function PaymentDenied() {
  const { hasAttempted } = useOutletContext();
  const navigate = useNavigate();

  useEffect(() => {
    if (!hasAttempted) {
      navigate("/checkout", { replace: true });
    }
  }, [hasAttempted, navigate]);

  if (!hasAttempted) return null;
  return (
    <section className="payment-result">
      <h1>Simulated payment declined</h1>

      <p>
        This first decline is part of the demo. No real payment was attempted,
        and your details were not checked by a payment processor. Your cart has
        been preserved. Try again returns you to an empty payment form.
      </p>

      <Link to="/checkout/form" className="payment-result-button">
        Try again
      </Link>
    </section>
  );
}

export default PaymentDenied;
