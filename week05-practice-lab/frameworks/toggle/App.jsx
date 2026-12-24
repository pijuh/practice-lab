import Receipt from "../src/Receipt.jsx";
import Counter from "../src/Counter.jsx";
import OrderForm from "../src/OrderForm.jsx";
import Menu from "../src/Menu.jsx";
import Card from "../src/Card.jsx";
import Special from "../src/Special.jsx";
import { useLocalStorage } from "../src/useLocalStorage.js";
import { useToggle } from "./useToggle.js";

const startOrder = [
  { id: "1", label: "Chai", amount: 350 },
  { id: "2", label: "Mandazi", amount: 120 },
];

// Answer for the React #7 challenge: useToggle shows and hides the menu.
export default function App() {
  const [order, setOrder] = useLocalStorage("seeker-order", startOrder);
  const [showMenu, toggleMenu] = useToggle(true);

  function addItem(item) {
    setOrder([...order, { ...item, id: crypto.randomUUID() }]);
  }

  function clearOrder() {
    setOrder([]);
  }

  return (
    <>
      <p>Items in your order: {order.length}</p>
      <Special />
      <Card title="Receipt">
        <Receipt shopName="Seeker Cafe" order={order} onClear={clearOrder} />
      </Card>
      <button onClick={toggleMenu}>{showMenu ? "Hide menu" : "Show menu"}</button>
      {showMenu && (
        <Card title="Menu">
          <Menu url="/menu.json" onAdd={addItem} />
        </Card>
      )}
      <OrderForm />
      <Counter />
    </>
  );
}
