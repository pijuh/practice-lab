import { NavLink, Route, Routes } from "react-router";
import Counter from "../src/Counter.jsx";
import OrderCount from "../src/OrderCount.jsx";
import { OrderProvider } from "../src/OrderContext.jsx";
import HomePage from "../src/pages/HomePage.jsx";
import MenuPage from "../src/pages/MenuPage.jsx";
import ItemPage from "../src/pages/ItemPage.jsx";
import OrderPage from "../src/pages/OrderPage.jsx";
import NotFound from "../src/pages/NotFound.jsx";

// Answer for the React #10 challenge (shown in Practice Lab 6): the active NavLink is underlined and bold.
// NavLink calls this with { isActive } and uses the class names it returns.
function linkClass({ isActive }) {
  return isActive ? "font-bold underline" : "opacity-80";
}

export default function App() {
  return (
    <OrderProvider>
      <nav className="flex gap-4 bg-violet-700 p-4 text-white">
        <NavLink to="/" className={linkClass}>Home</NavLink>
        <NavLink to="/menu" className={linkClass}>Menu</NavLink>
        <NavLink to="/order" className={linkClass}>Order</NavLink>
      </nav>
      <OrderCount />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/menu" element={<MenuPage />} />
        <Route path="/menu/:id" element={<ItemPage />} />
        <Route path="/order" element={<OrderPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Counter />
    </OrderProvider>
  );
}
