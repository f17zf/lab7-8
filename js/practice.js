const results = document.querySelector("#results");

// puts a line on the page
function show(text) {
  const li = document.createElement("li");
  li.textContent = text;
  results.appendChild(li);
}

// task 1: my name, city + visits
const name = "Fatemah";
const city = "Hamilton";
let visits = 0;

visits = visits + 1;

show(`Hello, ${name} from ${city}. Visits: ${visits}.`);

// task 2: checks which age group
function ticketLabel(age) {
  if (age < 12) {
    return "Child";
  } else if (age < 65) {
    return "Adult";
  }

  return "Senior";
}

show(`Age 8: ${ticketLabel(8)}`);
show(`Age 30: ${ticketLabel(30)}`);
show(`Age 70: ${ticketLabel(70)}`);

// task 3: five places, then list them
const places = [
  "Hamilton",
  "Mississauga",
  "Toronto",
  "Oakville",
  "Burlington"
];

show(`Number of places: ${places.length}`);
show(`Last place: ${places[places.length - 1]}`);

for (const place of places) {
  show(place);
}

// task 4: cafe items + prices
const cafeItems = [
  { title: "Latte", category: "Drinks", price: 4 },
  { title: "Tea", category: "Drinks", price: 2 },
  { title: "Muffin", category: "Snacks", price: 3 },
  { title: "Sandwich", category: "Meals", price: 7 }
];

for (const item of cafeItems) {
  show(`${item.title}: $${item.price}`);
}

// task 5: adds everything up
function totalPrice(items) {
  let total = 0;

  for (const item of items) {
    total = total + item.price;
  }

  return total;
}

show(`Total price: $${totalPrice(cafeItems)}`);