// Get the div where we will display output
const output = document.getElementById("output");

/**
 * Helper function to add text to the page
 */
function print(text, isSuccess = false) {
  const line = document.createElement("div");
  line.className = "line";
  if (isSuccess) {
    line.classList.add("success");
  }
  line.textContent = text;
  output.appendChild(line);
}

// Vehicle demo
const v = new Vehicle("Honda", "Monster Truck", 1999);
print(v.honk());
print(v.toString());

// Car demo
const c = new Car("Toyota", "Corolla", 2005);
print(c.toString());
print(`Car wheels: ${c.numWheels}`);

// Motorcycle demo
const m = new Motorcycle("Honda", "Nighthawk", 2000);
print(m.toString());
print(m.honk());
print(m.revEngine());
print(`Motorcycle wheels: ${m.numWheels}`);

// Garage demo
const g = new Garage(2);
print(`Garage vehicles: ${g.vehicles.length}`);

print(g.add(c), true);
print(g.add("Taco"));
print(g.add(m), true);
print(g.add(new Motorcycle("Honda", "Nighthawk", 2001)));

print("Demo complete ✔️", true);
