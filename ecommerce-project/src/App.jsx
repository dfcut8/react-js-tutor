import { useEffect, useState } from "react";
import { Route, Routes } from "react-router";
import { getCartItems } from "./api/cart";
import "./App.css";
import CheckoutPage from "./pages/CheckoutPage";
import HomePage from "./pages/HomePage";
import OrdersPage from "./pages/OrdersPage";
import TrackingPage from "./pages/TrackingPage";

function App() {
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    (async () => {
      setCartItems(await getCartItems());
      console.log("HomePage: successfully loaded cart items");
    })().catch(console.error);
  }, []);

  async function refreshCartItems() {
    setCartItems(await getCartItems());
    console.log("HomePage: successfully refreshed cart items");
  }

  return (
    <Routes>
      <Route
        index
        element={<HomePage cartItems={cartItems} refreshCartItems={refreshCartItems} />}
      />
      <Route path="checkout" element={<CheckoutPage cartItems={cartItems} />} />
      <Route path="orders" element={<OrdersPage cartItems={cartItems} />} />
      <Route path="tracking" element={<TrackingPage />} />
    </Routes>
  );
}

export default App;
