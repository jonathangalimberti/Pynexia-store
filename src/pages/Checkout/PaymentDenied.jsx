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
      <h1>Payment declined</h1>

      <p>
        We couldn't process your payment. Please check your payment details and
        try again.
      </p>

      <Link to="/checkout/form" className="payment-result-button">
        Try again
      </Link>
    </section>
  );
}

export default PaymentDenied;
