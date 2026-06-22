import { useEffect } from "react";
import { useAuthStore } from "../../store/authStore.ts";
import { useCartStore } from "../../store/cartStore.ts";
import { cartService } from "../../services/cart.service.ts";

export function CartSync() {
  const { isAuthenticated, isAdmin } = useAuthStore();
  const setItems = useCartStore((s) => s.setItems);

  useEffect(() => {
    if (isAuthenticated && !isAdmin) {
      const path = window.location.pathname;
      if (path.includes('/payment/success') || path.includes('/payment/cancel')) {
        return;
      }
      cartService
        .getCart()
        .then((res) =>
          setItems(res.data.items || [], res.data.totalAmount || 0),
        )
        .catch(() => setItems([], 0));
    } else {
      setItems([], 0);
    }
  }, [isAuthenticated]);

  return null;
}
