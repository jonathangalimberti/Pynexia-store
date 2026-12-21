import { useState, useEffect } from "react";
import { useNavigate, useOutletContext } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { isExpirationDateValid } from "../../utils/paymentValidation.js";
import "./PaymentForm.css";

function PaymentForm() {
  const { state, clearCart } = useCart();

  const { hasAttempted, setHasAttempted, setIsPaymentAccepted, isPaymentAccepted } =
    useOutletContext();

  const navigate = useNavigate();

  useEffect(() => {
    if (state.items.length === 0 && !isPaymentAccepted) {
      navigate("/checkout", { replace: true });
    }
  }, [state.items.length, isPaymentAccepted, navigate]);

  const [formData, setFormData] = useState({
    cardNumber: "",
    expirationDate: "",
    cvv: "",
    firstName: "",
    lastName: "",
  });

  function handleChange(event) {
    const { name, value } = event.target;
    let formattedValue = value;

    if (name === "cardNumber") {
      const digits = value.replace(/\D/g, "").slice(0, 16);
      formattedValue = digits.match(/.{1,4}/g)?.join(" ") || "";
    }

    if (name === "expirationDate") {
      const digits = value.replace(/\D/g, "").slice(0, 4);
      formattedValue =
        digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits;
    }

    if (name === "cvv") {
      formattedValue = value.replace(/\D/g, "").slice(0, 4);
    }

    setFormData((previousData) => ({
      ...previousData,
      [name]: formattedValue,
    }));
  }

  const cardNumberIsValid =
    formData.cardNumber.replace(/\s/g, "").length === 16;

  const expirationDateIsValid = isExpirationDateValid(formData.expirationDate);

  const cvvIsValid = /^\d{3,4}$/.test(formData.cvv);

  const firstNameIsValid = formData.firstName.trim().length > 0;
  const lastNameIsValid = formData.lastName.trim().length > 0;

  const formIsValid =
    cardNumberIsValid &&
    expirationDateIsValid &&
    cvvIsValid &&
    firstNameIsValid &&
    lastNameIsValid;

  function handleSubmit(event) {
    event.preventDefault();
    if (!formIsValid) return;

    if (!hasAttempted) {
      setHasAttempted(true);
      navigate("/checkout/form/denied");
    } else {
      setIsPaymentAccepted(true);
      clearCart();
      navigate("/checkout/form/accepted");
    }
  }

  return (
    <section className="payment-section">
      <div className="payment-container">
        <div className="payment-heading">
          <h1>Payment details</h1>
          <p>Complete the form to finish your purchase.</p>
        </div>

        <div className="payment-demo-warning">
          <strong>DEMO ONLY</strong>
          <p>
            Do not enter real payment information. Use fictional data for this
            payment simulation.
          </p>
        </div>

        <form className="payment-form" onSubmit={handleSubmit}>
          <div className="payment-form-group">
            <label htmlFor="cardNumber">Card number</label>
            <input
              type="text"
              id="cardNumber"
              name="cardNumber"
              placeholder="0000 0000 0000 0000"
              value={formData.cardNumber}
              onChange={handleChange}
              inputMode="numeric"
              autoComplete="off"
              maxLength={19}
              required
            />
          </div>

          <div className="payment-form-row">
            <div className="payment-form-group">
              <label htmlFor="expirationDate">Expiration date</label>
              <input
                type="text"
                id="expirationDate"
                name="expirationDate"
                placeholder="MM/YY"
                value={formData.expirationDate}
                onChange={handleChange}
                inputMode="numeric"
                autoComplete="off"
                maxLength={5}
                required
              />
            </div>

            <div className="payment-form-group">
              <label htmlFor="cvv">CVV</label>
              <input
                type="password"
                id="cvv"
                name="cvv"
                placeholder="000"
                value={formData.cvv}
                onChange={handleChange}
                inputMode="numeric"
                autoComplete="off"
                maxLength={4}
                required
              />
            </div>
          </div>

          <div className="payment-form-row">
            <div className="payment-form-group">
              <label htmlFor="firstName">First name</label>
              <input
                type="text"
                id="firstName"
                name="firstName"
                placeholder="First name"
                value={formData.firstName}
                onChange={handleChange}
                autoComplete="off"
                required
              />
            </div>

            <div className="payment-form-group">
              <label htmlFor="lastName">Last name</label>
              <input
                type="text"
                id="lastName"
                name="lastName"
                placeholder="Last name"
                value={formData.lastName}
                onChange={handleChange}
                autoComplete="off"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="payment-submit"
            disabled={!formIsValid}
          >
            Finish purchase
          </button>
        </form>
      </div>
    </section>
  );
}

export default PaymentForm;
