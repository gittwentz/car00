/*******************************************************
 * Car OO Challenge - Fully Commented Beginner Version
 *
 *
 * This file ONLY defines classes.
 * It does NOT automatically run any test code.
 *******************************************************/


/*******************************************************
 * PART 1: Vehicle (Parent Class)
 *
 * Requirements:
 * - Properties: make, model, year
 * - Method: honk() -> "Beep."
 * - Method: toString()
 *******************************************************/
class Vehicle {
  /**
   * The constructor runs when we create a new Vehicle:
   *   new Vehicle("Honda", "Civic", 2020)
   */
  constructor(make, model, year) {
    // Store the provided values on the object
    this.make = make;
    this.model = model;
    this.year = year;
  }

  /**
   * Every vehicle can honk
   */
  honk() {
    return "Beep.";
  }

  /**
   * Return a readable description of the vehicle
   */
  toString() {
    return `The vehicle is a ${this.make} ${this.model} from ${this.year}.`;
  }
}


/*******************************************************
 * PART 2: Car
 *
 * - Inherits from Vehicle
 * - Always has 4 wheels
 *******************************************************/
class Car extends Vehicle {
  constructor(make, model, year) {
    // Call the parent (Vehicle) constructor
    super(make, model, year);

    // Cars always have 4 wheels
    this.numWheels = 4;
  }
}


/*******************************************************
 * PART 3: Motorcycle
 *
 * - Inherits from Vehicle
 * - Always has 2 wheels
 * - Can rev its engine
 *******************************************************/
class Motorcycle extends Vehicle {
  constructor(make, model, year) {
    // Set up make, model, and year using Vehicle
    super(make, model, year);

    // Motorcycles always have 2 wheels
    this.numWheels = 2;
  }

  /**
   * Motorcycle-only behavior
   */
  revEngine() {
    return "VROOM!!!";
  }
}


/*******************************************************
 * PART 4: Garage
 *
 * - Stores vehicles in an array
 * - Has a maximum capacity
 *******************************************************/
class Garage {
  /**
   * Create a garage with a given capacity
   */
  constructor(capacity) {
    // Start with an empty garage
    this.vehicles = [];

    // Maximum number of vehicles allowed
    this.capacity = capacity;
  }

  /**
   * Try to add a vehicle to the garage
   */
  add(vehicle) {
    // Only Vehicle objects (or children) are allowed
    if (!(vehicle instanceof Vehicle)) {
      return "Only vehicles are allowed in here!";
    }

    // Check if the garage is already full
    if (this.vehicles.length >= this.capacity) {
      return "Sorry, we're full.";
    }

    // Add the vehicle to the garage
    this.vehicles.push(vehicle);
    return "Vehicle added!";
  }
}
