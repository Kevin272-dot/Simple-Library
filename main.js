const submit = document.querySelector(".submit-btn");

class Book {
  constructor(bookName, author, pages, read) {
    this.bookName = bookName;
    this.author = author;
    this.pages = pages;
    this.read = read;
    this.id = crypto.randomUUID();
  }
  toggleRead() {
    this.read = !this.read;
  }
}

const LibraryApp = {
  books: [],

  addBook(bookName, author, pages, read) {
    const newBook = new Book(bookName, author, pages, read);
    this.books.push(newBook);
    this.render();
  },

  deleteBook(id) {
    this.books = this.books.filter((book) => book.id !== id);
    this.render();
  },

  toggleBookRead(id) {
    const foundBook = this.books.find((book) => book.id === id);
    if (foundBook) {
      foundBook.toggleRead();
      this.render();
    }
  },

  render() {
    const contentBox = document.querySelector(".content");
    contentBox.textContent = "";
    const totalBooks = document.querySelector("#total-count");
    totalBooks.textContent = this.books.length;
    this.books.forEach((book) => {
      const card = document.createElement("div");
      card.classList.add("book-card");
      const title = document.createElement("h3");
      title.textContent = book.bookName;
      const author = document.createElement("p");
      author.textContent = `By: ${book.author}`;
      const pages = document.createElement("p");
      pages.textContent = `No. of pages: ${book.pages}`;
      const status = document.createElement("p");
      status.textContent = `Status: ${book.read ? "Read" : "Not read yet"}`;
      const actions = document.createElement("div");
      actions.classList.add("card-actions");
      const readBtn = document.createElement("button");
      readBtn.className = "read-btn";
      readBtn.textContent = book.read ? "Mark Unread" : "Mark Read";
      readBtn.dataset.id = book.id;
      const deleteBtn = document.createElement("button");
      deleteBtn.className = "delete-btn";
      deleteBtn.textContent = "Delete";
      deleteBtn.dataset.id = book.id;
      actions.append(readBtn, deleteBtn);
      card.append(title, author, pages, status, actions);
      contentBox.appendChild(card);
    });
    this.attachEventListeners();
  },
  attachEventListeners() {
    const readButtons = document.querySelectorAll(".read-btn");
    readButtons.forEach((button) => {
      button.addEventListener("click", (e) =>
        this.toggleBookRead(e.target.dataset.id),
      );
    });
    const deleteButtons = document.querySelectorAll(".delete-btn");
    deleteButtons.forEach((button) => {
      button.addEventListener("click", (e) =>
        this.deleteBook(e.target.dataset.id),
      );
    });
  },
};

function getForm() {
  const nameInput = document.querySelector("#book-name");
  const authorInput = document.querySelector("#author");
  const pagesInput = document.querySelector("#pages");
  const hasReadInput = document.querySelector('input[name="hasRead"]:checked');

  if (!nameInput.value || !authorInput.value || !pagesInput.value) return;

  const read = hasReadInput.value === "yes";

  LibraryApp.addBook(
    nameInput.value,
    authorInput.value,
    pagesInput.value,
    read,
  );

  document.querySelector("#book-form").reset();
  document.querySelector("#input-book").close();
}

submit.addEventListener("click", (event) => {
  event.preventDefault();
  getForm();
});
