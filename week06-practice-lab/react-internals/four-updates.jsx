import { useState } from "react";
import { createRoot } from "react-dom/client";

// Answer for the React internals #3 challenge (shown in Practice Lab 6): 10.
// The queue starts from 0: replace with 0 + 5 = 5, updater 5 + 1 = 6, replace with 0 + 1 = 1 (served is still 0 here), updater 1 * 10 = 10.
function Counter() {
  const [served, setServed] = useState(0);
  function handle() {
    setServed(served + 5);
    setServed((s) => s + 1);
    setServed(served + 1);
    setServed((s) => s * 10);
  }
  return (
    <>
      <p>Served: {served}</p>
      <button onClick={handle}>Click once</button>
    </>
  );
}

createRoot(document.getElementById("root")).render(<Counter />);
