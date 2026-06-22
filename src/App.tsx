import { useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useAuthStore } from "./store/authStore.ts";
import { Layout } from "./components/layout/Layout.tsx";
import { ProtectedRoute, AdminRoute } from "./components/common/ProtectedRoute.tsx";
import { CartSync } from "./components/cart/CartSync.tsx";
import { Login } from "./pages/auth/Login.tsx";
import { Register } from "./pages/auth/Register.tsx";
import { Restaurants } from "./pages/shop/Restaurants.tsx";
import { MenuItems } from "./pages/shop/MenuItems.tsx";
import { Cart } from "./pages/shop/Cart.tsx";
import { Orders } from "./pages/shop/Orders.tsx";
import { OrderDetail } from "./pages/shop/OrderDetail.tsx";
import { PaymentSuccess } from "./pages/shop/PaymentSuccess.tsx";
import { PaymentCancel } from "./pages/shop/PaymentCancel.tsx";
import { AdminRestaurants } from "./pages/admin/AdminRestaurants.tsx";
import { AdminMenuItems } from "./pages/admin/AdminMenuItems.tsx";
import { AdminCategories } from "./pages/admin/AdminCategories.tsx";
import { AdminOrders } from "./pages/admin/AdminOrders.tsx";
import { AdminCarts } from "./pages/admin/AdminCarts.tsx";
import { AdminUsers } from "./pages/admin/AdminUsers.tsx";
import { AdminMessages } from "./pages/admin/AdminMessages.tsx";
import { AdminMails } from "./pages/admin/AdminMails.tsx";

function App() {
  const loadFromStorage = useAuthStore((s) => s.loadFromStorage);

  useEffect(() => {
    loadFromStorage();
  }, []);

  return (
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <CartSync />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/auth/login" element={<Login />} />
          <Route path="/auth/register" element={<Register />} />
          <Route path="/delivery/restaurants" element={<Restaurants />} />
          <Route path="/delivery/restaurants/:restaurantId/menu" element={<MenuItems />} />
          <Route element={<ProtectedRoute />}>
            <Route path="/delivery/cart" element={<Cart />} />
            <Route path="/delivery/orders" element={<Orders />} />
            <Route path="/delivery/orders/:id" element={<OrderDetail />} />
          </Route>
          <Route path="/delivery/payment/success" element={<PaymentSuccess />} />
          <Route path="/delivery/payment/cancel" element={<PaymentCancel />} />
          <Route element={<AdminRoute />}>
            <Route path="/delivery/admin/restaurants" element={<AdminRestaurants />} />
            <Route path="/delivery/admin/menu-items" element={<AdminMenuItems />} />
            <Route path="/delivery/admin/categories" element={<AdminCategories />} />
            <Route path="/delivery/admin/orders" element={<AdminOrders />} />
            <Route path="/delivery/admin/carts" element={<AdminCarts />} />
            <Route path="/delivery/admin/users" element={<AdminUsers />} />
            <Route path="/delivery/admin/messages" element={<AdminMessages />} />
            <Route path="/delivery/admin/mails" element={<AdminMails />} />
          </Route>
        </Route>
        <Route path="*" element={<Navigate to="/delivery/restaurants" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
