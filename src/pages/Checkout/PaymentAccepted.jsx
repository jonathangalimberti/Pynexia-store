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
      <h1>Simulated payment accepted</h1>
      <p>
        This is a simulated success. No real payment was processed and no real
        order was created. Your cart has been cleared as part of the demo.
        Return to the store to continue browsing.
      </p>
      <Link to="/" className="payment-result-button">
        Back to store
      </Link>
    </section>
  );
}

export default PaymentAccepted;
