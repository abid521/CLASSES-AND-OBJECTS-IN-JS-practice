let carTax = {
  calcTax() {
    console.log("the tax rate is 20%");
  },
};

class fortuner {
  start() {
    console.log("start");
  }

  stop() {
    console.log("stop");
  }
}
let car = new fortuner();
console.log(car);

car.__proto__ = carTax;

let employee = {
  calcTax() {
    console.log("tax rate is 10%");
  },
};

let abid = {
  salary: 50000,
};

abid.__proto__ = employee;

class ToyotaCar {
  constructor(brand, mileage) {
    console.log("creating new object");

    this.brand = brand;
    this.mileage = mileage;
  }
  start() {
    console.log("start");
  }

  stop() {
    console.log("stop");
  }
}
let fortuner = new ToyotaCar("Toyota", 12);
console.log(fortuner);

class parent {
  constructor(eyes) {
    this.species = "homo sapiens";
    this.eyes = eyes;
  }
  haircolor() {
    console.log("red");
  }

  skincolor() {
    console.log("white");
  }
}

class child extends parent {
  constructor(eyes) {
    super(eyes);
  }

  height() {
    console.log("dwarf");
  }
  skincolor() {
    console.log("black");
  }
}

let baby = new child("blue");

class user {
  constructor(name, email) {
    this.name = name;
    this.email = email;
  }
  viewData() {
    console.log("important data");
  }
}

class Admin extends user {
  constructor(name, email) {
    super(name, email);
  }
  editData() {
    console.log("you can edit the data");
  }
}

let student = new user("abid", "abc@gmail.com");

let admin = new Admin("admin", "admin@gmail.com");

let a = 1;
let b = 2;

console.log(a + b);
try {
  console.log(a + ab);
} catch (err) {
  console.log(err);
}
console.log(a - b);
