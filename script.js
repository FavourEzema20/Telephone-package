class PrintNumberObserver {
  update(phoneNumber) {
    console.log(phoneNumber);
  }
}

class NowDiallingObserver {
  update(phoneNumber) {
    console.log(`Now dialing ${phoneNumber}`);
  }
}

//  Telephone class

class Telephone {
  constructor() {
    this.phonenumber = [];
    this.observers = [];
  }

  // Register a new observer

  addObserver(observer) {
    this.observers.push(observer);
  }

  // Remove an existing observer

  removeObserver(observer) {
    this.observers = this.observers.filter(
      (currentobserver) => currentobserver !== observer,
    );
  }

  // Notify all observers when a number is dailed

  notifyObservers(phonenumber) {
    this.observers.forEach((observer) => observer.update(phonenumber));
  }

  // For phonenumber

  addPhoneNumber(phonenumber) {
    this.phonenumber.push(phonenumber);
    console.log(`${phonenumber} has been added.`);
  }

  removePhoneNumber(phonenumber) {
    this.phonenumber = this.phonenumber.filter(
      (currentphonenumber) => currentphonenumber !== phonenumber,
    );
    console.log(`${phonenumber} has been deleted.`);
  }

  dialPhoneNumber(phoneNumber) {
    if (this.phonenumber.includes(phoneNumber)) {
      this.notifyObservers(phoneNumber);
    } else {
      console.log(`${phoneNumber} is not in your contact list.`);
    }
  }
}

let myphone = new Telephone();

// Create the two observers
let observer1 = new PrintNumberObserver();
let observer2 = new NowDiallingObserver();

// Register both observers with the telephone
myphone.addObserver(observer1);
myphone.addObserver(observer2);

// Add phone numbers
myphone.addPhoneNumber("2348161524014");
myphone.addPhoneNumber("07012345678");

// Dial a saved number (observers will be notified)
myphone.dialPhoneNumber("2348161524014");

// Try to dial a number not in the list
myphone.dialPhoneNumber("7068974254");

// Remove a number and try again
myphone.removePhoneNumber("2348161524014");
myphone.dialPhoneNumber("2348161524014");
