// Answer for the objects challenge (shown in Practice Lab 4).
const customer = { name: "Amina", visits: 3 };

customer.visits = customer.visits + 1;
customer.favourite = "Chai";
console.log(customer);

function greet(person) {
  return `Karibu again, ${person.name}! Visit ${person.visits}.`;
}

console.log(greet(customer));
