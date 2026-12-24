import { useEffect, useState } from "react";

// Answer for the React #5 challenge (shown in Practice Lab 5): a counter that ticks every second.
export default function OpenTimer() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setSeconds((s) => s + 1);
    }, 1000);
    return () => clearInterval(id);
  }, []);

  return <p>Open for {seconds} seconds</p>;
}
