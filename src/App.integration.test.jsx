import "bootstrap/dist/css/bootstrap.min.css";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { HashRouter } from "react-router-dom";
import App from "./App.jsx";
import { CartProvider } from "./context/CartContext.jsx";

function renderApp() {
  return render(
    <HashRouter>
      <CartProvider>
        <App />
      </CartProvider>
    </HashRouter>,
  );
}

describe("application route integration", () => {
  beforeEach(() => {
    localStorage.clear();
    window.location.hash = "#/";
  });

  afterEach(() => {
    cleanup();
    localStorage.clear();
    window.history.replaceState(null, "", "/");
  });

  it("navigates from the real catalog to a product detail and back to the store", async () => {
    const user = userEvent.setup();
    renderApp();

    expect(
      screen.getByRole("heading", { name: "Technology that moves with you." }),
    ).toBeInTheDocument();

    await user.click(screen.getAllByRole("link", { name: /iPhone 16 Pro/ })[0]);
    expect(
      await screen.findByRole("heading", { name: "iPhone 16 Pro" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Product features" })).toBeInTheDocument();

    await user.click(screen.getByRole("link", { name: /Back to store/ }));
    expect(
      await screen.findByRole("heading", { name: "Technology that moves with you." }),
    ).toBeInTheDocument();
  });

  it("prioritizes only the featured iPhone image as the mobile LCP candidate", () => {
    renderApp();

    const iphoneImages = screen.getAllByRole("img", { name: "iPhone 16 Pro" });
    expect(iphoneImages).toHaveLength(2);

    const [featuredImage, catalogImage] = iphoneImages;
    expect(featuredImage.closest("#products")).toBeInTheDocument();
    expect(featuredImage).toHaveAttribute("fetchpriority", "high");
    expect(catalogImage.closest("#catalog")).toBeInTheDocument();
    expect(catalogImage).not.toHaveAttribute("fetchpriority", "high");

    for (const image of screen.getAllByRole("img")) {
      if (image !== featuredImage) {
        expect(image).not.toHaveAttribute("fetchpriority", "high");
      }
    }
  });

  it("renders the 404 page for an unknown application route", () => {
    window.location.hash = "#/missing-page";
    renderApp();

    expect(screen.getByRole("heading", { name: "404" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Back to store" })).toBeInTheDocument();
  });
});
