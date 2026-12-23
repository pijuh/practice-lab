import { useState } from "react";

// React #2 answer: a Reset button that sets served back to zero.
export default function Counter() {
  const [served, setServed] = useState(0);

  return (
    <div>
      <p>Customers served: {served}</p>
      {served > 0 && <p>Thank you for ordering!</p>}
      <button onClick={() => setServed(served + 1)}>Serve a customer</button>
      <button onClick={() => setServed(0)}>Reset</button>
    </div>
  );
}
