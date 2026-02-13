export default class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  getRole() {
    return "Person";
  }

  getDetails() {
    return `${this.name}, ${this.age} years old, ${this.getRole()}`;
  }
}
