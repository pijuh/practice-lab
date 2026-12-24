import { useState } from "react";

// Answer for the React #7 challenge (shown in Practice Lab 5): a hook that flips true and false.
export function useToggle(initialValue = false) {
  const [on, setOn] = useState(initialValue);
  function toggle() {
    setOn((value) => !value);
  }
  return [on, toggle];
}
