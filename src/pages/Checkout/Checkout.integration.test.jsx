import { cleanup, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { HashRouter, Route, Routes } from "react-router-dom";
import { CartProvider, useCart } from "../../context/CartContext.jsx";
import Checkout from "./Checkout.jsx";
import CheckoutLayout from "./CheckoutLayout.jsx";
import PaymentAccepted from "./PaymentAccepted.jsx";
import PaymentDenied from "./PaymentDenied.jsx";
import PaymentForm from "./PaymentForm.jsx";

const cart = {
  items: [
    {
      id: 1,
      name: "Test phone",
      price: 120,
      image: "/test-phone.jpg",
      quantity: 2,
    },
  ],
};

function CartStateProbe() {
  const { state } = useCart();

  return (
    <output data-testid="cart-state">{JSON.stringify(state.items)}</output>
  );
}

function renderCheckout() {
  return render(
    <HashRouter>
      <CartProvider>
        <CartStateProbe />
        <Routes>
          <Route path="/checkout" element={<CheckoutLayout />}>
            <Route index element={<Checkout />} />
            <Route path="form" element={<PaymentForm />} />
            <Route path="form/denied" element={<PaymentDenied />} />
            <Route path="form/accepted" element={<PaymentAccepted />} />
          </Route>
        </Routes>
      </CartProvider>
    </HashRouter>,
  );
}

async function enterValidPayment(user) {
  await user.type(screen.getByLabelText("Card number"), "4242424242424242");
  await user.type(screen.getByLabelText("Expiration date"), "1230");
  await user.type(screen.getByLabelText("CVV"), "123");
  await user.type(screen.getByLabelText("First name"), "Taylor");
  await user.type(screen.getByLabelText("Last name"), "Example");
  await user.click(screen.getByRole("button", { name: "Finish purchase" }));
}

function moveBrowserHistory(direction) {
  return new Promise((resolve) => {
    window.addEventListener("hashchange", resolve, { once: true });
    window.history[direction]();
  });
}

describe("checkout declined payment and retry flow", () => {
  beforeEach(() => {
    localStorage.clear();
    localStorage.setItem("pynexia-cart", JSON.stringify(cart));
    window.location.hash = "#/checkout";
  });

  afterEach(() => {
    cleanup();
    localStorage.clear();
    window.history.replaceState(null, "", "/");
  });

  it("declines the first valid payment, preserves the cart, and resets the form on retry", async () => {
    const user = userEvent.setup();
    renderCheckout();

    expect(
      screen.getByRole("heading", { name: "Order summary" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Test phone" })).toBeInTheDocument();
    expect(screen.getByText("Quantity: 2")).toBeInTheDocument();
    expect(screen.getAllByText("$240.00")).toHaveLength(2);

    expect(screen.getByTestId("cart-state")).toHaveTextContent(
      JSON.stringify(cart.items),
    );

    await user.click(screen.getByRole("link", { name: "Continue to payment" }));

    await user.type(screen.getByLabelText("Card number"), "4242424242424242");
    await user.type(screen.getByLabelText("Expiration date"), "1230");
    await user.type(screen.getByLabelText("CVV"), "123");
    await user.type(screen.getByLabelText("First name"), "Taylor");
    await user.type(screen.getByLabelText("Last name"), "Example");

    await user.click(screen.getByRole("button", { name: "Finish purchase" }));

    expect(
      await screen.findByRole("heading", { name: "Simulated payment declined" }),
    ).toBeInTheDocument();
    expect(screen.getByText(/no real payment was attempted/i)).toBeInTheDocument();
    expect(screen.getByText(/details were not checked by a payment processor/i)).toBeInTheDocument();
    expect(screen.getByText(/your cart has been preserved/i)).toBeInTheDocument();
    expect(screen.queryByText(/check your payment details/i)).not.toBeInTheDocument();
    expect(screen.getByTestId("cart-state")).toHaveTextContent(
      JSON.stringify(cart.items),
    );

    await user.click(screen.getByRole("link", { name: "Try again" }));

    expect(
      await screen.findByRole("heading", { name: "Payment details" }),
    ).toBeInTheDocument();
    expect(screen.getByLabelText("Card number")).toHaveValue("");
    expect(screen.getByLabelText("Expiration date")).toHaveValue("");
    expect(screen.getByLabelText("CVV")).toHaveValue("");
    expect(screen.getByLabelText("First name")).toHaveValue("");
    expect(screen.getByLabelText("Last name")).toHaveValue("");
    expect(screen.getByTestId("cart-state")).toHaveTextContent(
      JSON.stringify(cart.items),
    );
  });

  it("accepts the second valid payment and clears the cart", async () => {
    const user = userEvent.setup();
    renderCheckout();

    await user.click(screen.getByRole("link", { name: "Continue to payment" }));
    await enterValidPayment(user);

    expect(
      await screen.findByRole("heading", { name: "Simulated payment declined" }),
    ).toBeInTheDocument();

    await user.click(screen.getByRole("link", { name: "Try again" }));
    expect(
      await screen.findByRole("heading", { name: "Payment details" }),
    ).toBeInTheDocument();
    await enterValidPayment(user);

    expect(
      await screen.findByRole("heading", { name: "Simulated payment accepted" }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/no real payment was processed and no real order was created/i),
    ).toBeInTheDocument();
    expect(screen.getByText(/your cart has been cleared as part of the demo/i)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Back to store" })).toBeInTheDocument();
    expect(screen.getByTestId("cart-state")).toHaveTextContent("[]");

    await waitFor(() => {
      expect(JSON.parse(localStorage.getItem("pynexia-cart"))).toEqual({
        items: [],
      });
    });
  });

  it("keeps the accepted result and empty cart after browser Back and Forward", async () => {
    const user = userEvent.setup();
    renderCheckout();

    await user.click(screen.getByRole("link", { name: "Continue to payment" }));
    await enterValidPayment(user);
    expect(
      await screen.findByRole("heading", { name: "Simulated payment declined" }),
    ).toBeInTheDocument();

    await user.click(screen.getByRole("link", { name: "Try again" }));
    await enterValidPayment(user);
    expect(
      await screen.findByRole("heading", { name: "Simulated payment accepted" }),
    ).toBeInTheDocument();

    await moveBrowserHistory("back");
    await waitFor(() => {
      expect(window.location.hash).toBe("#/checkout/form/accepted");
      expect(
        screen.getByRole("heading", { name: "Simulated payment accepted" }),
      ).toBeInTheDocument();
    });
    expect(screen.queryByRole("heading", { name: "Payment details" })).not.toBeInTheDocument();
    expect(screen.getByTestId("cart-state")).toHaveTextContent("[]");

    window.history.forward();
    await waitFor(() => {
      expect(
        screen.getByRole("heading", { name: "Simulated payment accepted" }),
      ).toBeInTheDocument();
    });
    expect(screen.queryByRole("heading", { name: "Order summary" })).not.toBeInTheDocument();
    expect(screen.getByTestId("cart-state")).toHaveTextContent("[]");
  });

  it("preserves the cart and allows retry after browser Back and Forward from a decline", async () => {
    const user = userEvent.setup();
    renderCheckout();

    await user.click(screen.getByRole("link", { name: "Continue to payment" }));
    await enterValidPayment(user);
    expect(
      await screen.findByRole("heading", { name: "Simulated payment declined" }),
    ).toBeInTheDocument();

    await moveBrowserHistory("back");
    expect(
      await screen.findByRole("heading", { name: "Payment details" }),
    ).toBeInTheDocument();
    expect(screen.getByLabelText("Card number")).toHaveValue("");
    expect(screen.getByTestId("cart-state")).toHaveTextContent(
      JSON.stringify(cart.items),
    );

    await moveBrowserHistory("forward");
    expect(
      await screen.findByRole("heading", { name: "Simulated payment declined" }),
    ).toBeInTheDocument();
    expect(screen.getByTestId("cart-state")).toHaveTextContent(
      JSON.stringify(cart.items),
    );

    await user.click(screen.getByRole("link", { name: "Try again" }));
    expect(
      await screen.findByRole("heading", { name: "Payment details" }),
    ).toBeInTheDocument();
    expect(screen.getByLabelText("Card number")).toHaveValue("");
  });

  it("redirects direct access to protected checkout result routes", async () => {
    window.location.hash = "#/checkout/form/denied";
    renderCheckout();

    expect(
      await screen.findByRole("heading", { name: "Order summary" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Test phone" })).toBeInTheDocument();

    cleanup();
    window.location.hash = "#/checkout/form/accepted";
    renderCheckout();

    expect(
      await screen.findByRole("heading", { name: "Order summary" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Test phone" })).toBeInTheDocument();
  });

  it("redirects direct payment-form access with an empty cart to the empty summary", async () => {
    localStorage.clear();
    window.location.hash = "#/checkout/form";
    renderCheckout();

    expect(
      await screen.findByRole("heading", { name: "Order summary" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Your cart is empty.")).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Payment details" })).not.toBeInTheDocument();
  });

  it("shows the empty summary when checkout is opened directly without a cart", async () => {
    localStorage.clear();
    window.location.hash = "#/checkout";
    renderCheckout();

    expect(
      await screen.findByRole("heading", { name: "Order summary" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Your cart is empty.")).toBeInTheDocument();
  });

  it("allows direct access to the payment form when the cart contains a product", async () => {
    window.location.hash = "#/checkout/form";
    renderCheckout();

    expect(
      await screen.findByRole("heading", { name: "Payment details" }),
    ).toBeInTheDocument();
    expect(screen.getByTestId("cart-state")).toHaveTextContent(
      JSON.stringify(cart.items),
    );
  });

  it("keeps submission disabled until each payment field is valid", async () => {
    const user = userEvent.setup();
    renderCheckout();

    await user.click(screen.getByRole("link", { name: "Continue to payment" }));
    const submit = screen.getByRole("button", { name: "Finish purchase" });
    expect(submit).toBeDisabled();
    expect(
      screen.getByText(
        "Complete all required fields with valid information to enable this button.",
      ),
    ).toBeVisible();

    const cardNumber = screen.getByLabelText("Card number");
    await user.type(cardNumber, "1234abcd56789012");
    expect(cardNumber).toHaveValue("1234 5678 9012");
    await user.type(screen.getByLabelText("Expiration date"), "1399");
    await user.type(screen.getByLabelText("CVV"), "12");
    await user.type(screen.getByLabelText("First name"), "Taylor");
    expect(submit).toBeDisabled();
    expect(
      screen.getByText(
        "Complete all required fields with valid information to enable this button.",
      ),
    ).toBeVisible();

    await user.clear(cardNumber);
    await user.type(cardNumber, "4242424242424242");
    const expirationDate = screen.getByLabelText("Expiration date");
    await user.clear(expirationDate);
    await user.type(expirationDate, "1230");
    const cvv = screen.getByLabelText("CVV");
    await user.clear(cvv);
    await user.type(cvv, "123");
    await user.type(screen.getByLabelText("Last name"), "Example");

    expect(submit).toBeEnabled();
  });

  it.each([
    ["Card number", "cardNumber", "1234", "Enter a 16-digit card number."],
    [
      "Expiration date",
      "expirationDate",
      "1399",
      "Enter a valid, unexpired date in MM/YY format.",
    ],
    ["CVV", "cvv", "12", "Enter a 3- or 4-digit CVV."],
    ["First name", "firstName", "", "Enter your first name."],
    ["Last name", "lastName", "", "Enter your last name."],
  ])("provides associated validation feedback for an invalid %s", async (label, id, value, message) => {
    const user = userEvent.setup();
    renderCheckout();

    await user.click(screen.getByRole("link", { name: "Continue to payment" }));
    const input = screen.getByLabelText(label);
    expect(input).not.toHaveAttribute("aria-invalid", "true");
    expect(screen.queryByText(message)).not.toBeInTheDocument();

    if (value) {
      await user.type(input, value);
    } else {
      await user.click(input);
    }
    await user.click(screen.getByRole("heading", { name: "Payment details" }));

    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(input).toHaveAttribute("aria-describedby", `${id}-error`);
    expect(document.getElementById(`${id}-error`)).toHaveTextContent(message);
    expect(screen.getByText(message)).toBeVisible();

    if (label === "First name") {
      await user.type(input, "Taylor");

      expect(screen.queryByText(message)).not.toBeInTheDocument();
      expect(input).not.toHaveAttribute("aria-invalid", "true");
      expect(input).not.toHaveAttribute("aria-describedby");
    }
  });
});
