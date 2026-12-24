import { NavLink, Route, Routes } from "react-router";
import Counter from "../src/Counter.jsx";
import OrderCount from "../src/OrderCount.jsx";
import { OrderProvider } from "../src/OrderContext.jsx";
import HomePage from "../src/pages/HomePage.jsx";
import MenuPage from "../src/pages/MenuPage.jsx";
import ItemPage from "./ItemPage.jsx";
import OrderPage from "../src/pages/OrderPage.jsx";
import NotFound from "../src/pages/NotFound.jsx";
import AboutPage from "./AboutPage.jsx";

// Answer for the React #9 challenge: an About route and a NavLink to it.
export default function App() {
  return (
    <OrderProvider>
      <nav>
        <NavLink to="/">Home</NavLink> · <NavLink to="/menu">Menu</NavLink> · <NavLink to="/order">Order</NavLink> · <NavLink to="/about">About</NavLink>
      </nav>
      <OrderCount />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/menu" element={<MenuPage />} />
        <Route path="/menu/:id" element={<ItemPage />} />
        <Route path="/order" element={<OrderPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Counter />
    </OrderProvider>
  );
}
