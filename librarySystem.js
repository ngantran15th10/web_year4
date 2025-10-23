// Book Class
class Book {
  constructor(title, author, isbn, availableCopies) {
    this.title = title;
    this.author = author;
    this.isbn = isbn;
    this.availableCopies = availableCopies;
  }

  borrowBook() {
    this.availableCopies--;
  }

  returnBook() {
    this.availableCopies++;
  }
}

// User Class (Abstract)
class User {
  constructor(name, userType) {
    if (new.target === User) {
      throw new Error("Cannot instantiate abstract class User");
    }
    this.name = name;
    this.userType = userType;
    this.borrowedBooks = [];
  }

  borrow(book) {
    throw new Error("Abstract method 'borrow()' must be implemented");
  }

  return(book) {
    const index = this.borrowedBooks.findIndex(b => b.isbn === book.isbn);
    if (index === -1) {
      throw new Error(`${this.name} has not borrowed "${book.title}"`);
    }
    this.borrowedBooks.splice(index, 1);
    book.returnBook();
  }
}

// Student Class
class Student extends User {
  constructor(name) {
    super(name, "Student");
  }

  borrow(book) {
    if (this.borrowedBooks.length >= 3) {
      throw new Error(`${this.name} cannot borrow more than 3 books`);
    }
    if (book.availableCopies <= 0) {
      throw new Error(`"${book.title}" is not available`);
    }
    this.borrowedBooks.push(book);
    book.borrowBook();
  }
}

// Teacher Class
class Teacher extends User {
  constructor(name) {
    super(name, "Teacher");
  }

  borrow(book) {
    if (this.borrowedBooks.length >= 5) {
      throw new Error(`${this.name} cannot borrow more than 5 books`);
    }
    if (book.availableCopies <= 0) {
      throw new Error(`"${book.title}" is not available`);
    }
    this.borrowedBooks.push(book);
    book.borrowBook();
  }
}

// Library Class
class Library {
  constructor() {
    this.books = [];
    this.users = [];
  }

  addBook(book) {
    this.books.push(book);
  }

  addUser(user) {
    this.users.push(user);
  }

  borrowBook(user, book) {
    user.borrow(book);
  }

  returnBook(user, book) {
    user.return(book);
  }

  listAvailableBooks() {
    return this.books.filter(book => book.availableCopies > 0);
  }
}


const library = new Library();

const book1 = new Book("JavaScript Basics", "John Doe", "001", 2);
const book2 = new Book("OOP Concepts", "Jane Smith", "002", 1);
const book3 = new Book("Web Development", "Bob Johnson", "003", 3);

library.addBook(book1);
library.addBook(book2);
library.addBook(book3);

const student1 = new Student("Alice");
const teacher1 = new Teacher("Mr. Brown");

library.addUser(student1);
library.addUser(teacher1);

library.borrowBook(student1, book1);
library.borrowBook(teacher1, book2);

console.log("Available books:", library.listAvailableBooks().map(b => b.title));
console.log("Student borrowed:", student1.borrowedBooks.map(b => b.title));

library.returnBook(student1, book1);
console.log("After return:", library.listAvailableBooks().map(b => b.title));