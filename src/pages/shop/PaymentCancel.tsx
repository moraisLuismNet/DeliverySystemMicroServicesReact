import { useEffect } from "react";
import { Link } from "react-router-dom";
import { cartService } from "../../services/cart.service.ts";

export function PaymentCancel() {
  useEffect(() => {
    cartService.restoreCart().catch(() => {});
  }, []);

  return (
    <div className="container mt-5 text-center">
      <div className="card shadow-sm p-5">
        <i className="pi pi-times-circle text-danger" style={{ fontSize: "4rem" }}></i>
        <h2 className="mt-3">Payment Cancelled</h2>
        <p className="text-muted">Your payment was cancelled. Please try again.</p>
        <div className="mt-4">
          <Link to="/delivery/cart" className="btn btn-primary me-2">Return to Cart</Link>
          <Link to="/delivery/restaurants" className="btn btn-outline-secondary">Continue Shopping</Link>
        </div>
      </div>
    </div>
  );
}
