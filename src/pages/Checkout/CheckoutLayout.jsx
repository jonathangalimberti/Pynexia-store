import { Outlet } from "react-router-dom";
import { useState } from "react";

function CheckoutLayout() {
  const [hasAttempted, setHasAttempted] = useState(false);
  const [isPaymentAccepted, setIsPaymentAccepted] = useState(false);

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