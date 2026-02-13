import Person from "./Person";

export default class Student extends Person {
  constructor(name, age, grade) {
    super(name, age);
    this.grade = grade;
  }

  getRole() {
    return "Student";   // overriding
  }

  getDetails() {
    return `${super.getDetails()}, Grade: ${this.grade}`;
  }
}
