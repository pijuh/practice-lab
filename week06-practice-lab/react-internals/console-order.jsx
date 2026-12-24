import { useEffect, useLayoutEffect, useState } from "react";
import { createRoot } from "react-dom/client";

// Answer for the React internals #2 challenge (shown in Practice Lab 6).
// Load: render List, render Line Chai, layout effect List, effect Line Chai.
// Click: render List, render Line Chai, render Line Samosa, layout effect List, effect Line Chai, effect Line Samosa.
function Line({ label }) {
  console.log(`render Line ${label}`);
  useEffect(() => console.log(`effect Line ${label}`));
  return <li>{label}</li>;
}

function List() {
  const [items, setItems] = useState(["Chai"]);
  console.log("render List");
  useLayoutEffect(() => console.log("layout effect List"));
  return (
    <>
      <ul>{items.map((i) => <Line key={i} label={i} />)}</ul>
      <button onClick={() => setItems([...items, "Samosa"])}>Add</button>
    </>
  );
}

createRoot(document.getElementById("root")).render(<List />);
