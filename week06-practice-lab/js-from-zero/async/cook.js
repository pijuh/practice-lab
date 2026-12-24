export function cook(dish, ms) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (dish === "Samosa") {
        reject(new Error("Samosa is sold out"));
      } else {
        resolve(`${dish} ready`);
      }
    }, ms);
  });
}
