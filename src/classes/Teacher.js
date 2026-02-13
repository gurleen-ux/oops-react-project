import Person from "./Person";

export default class Teacher extends Person {
  constructor(name, age, subject) {
    super(name, age);
    this.subject = subject;
  }

  getRole() {
    return "Teacher";   // overriding
  }

  getDetails() {
    return `${super.getDetails()}, Subject: ${this.subject}`;
  }
}
