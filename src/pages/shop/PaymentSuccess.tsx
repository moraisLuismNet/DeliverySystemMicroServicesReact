import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useCartStore } from "../../store/cartStore.ts";
import { cartService } from "../../services/cart.service.ts";

export function PaymentSuccess() {
  const setItems = useCartStore((s) => s.setItems);

  useEffect(() => {
    cartService
      .clearCart(false)
      .then(() => cartService.getCart())
      .then((res) => setItems(res.data.items || [], res.data.totalAmount || 0))
      .catch(() => setItems([], 0));
  }, []);

  return (
    <div className="container mt-5 text-center">
      <div className="card shadow-sm p-5">
        <i className="pi pi-check-circle text-success" style={{ fontSize: "4rem" }}></i>
        <h2 className="mt-3">Payment Successful!</h2>
        <p className="text-muted">Your order has been placed successfully.</p>
        <div className="mt-4">
          <Link to="/delivery/orders" className="btn btn-primary me-2">View My Orders</Link>
          <Link to="/delivery/restaurants" className="btn btn-outline-secondary">Continue Shopping</Link>
        </div>
      </div>
    </div>
  );
}
