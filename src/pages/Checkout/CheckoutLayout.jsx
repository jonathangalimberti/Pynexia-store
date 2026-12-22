import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useState } from "react";

function CheckoutLayout() {
  const location = useLocation();
  const [hasAttempted, setHasAttempted] = useState(false);
  const [isPaymentAccepted, setIsPaymentAccepted] = useState(
    () => location.state?.paymentAccepted === true,
  );

  if (isPaymentAccepted && location.pathname !== "/checkout/form/accepted") {
    return (
      <Navigate
        to="/checkout/form/accepted"
        replace
        state={{ paymentAccepted: true }}
      />
    );
  }

  return (
    <section>
      <Outlet
        context={{
          hasAttempted,
          setHasAttempted,
          isPaymentAccepted,
          setIsPaymentAccepted,
        }}
      />
    </section>
  );
}

export default CheckoutLayout;
