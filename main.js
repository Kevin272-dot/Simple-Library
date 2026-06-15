let submit = document.querySelector(".submit-btn");
let library = [];

function Book(bookName, author, pages, read) {
  this.bookName = bookName;
  this.author = author;
  this.pages = pages;
  this.read = read;
  this.id = crypto.randomUUID();
}

function addToUi() {
  const contentBox = document.querySelector(".content");
  contentBox.textContent = "";
  const totalBooks = document.querySelector("#total-count");
  totalBooks.textContent = library.length;
  library.forEach((book) => {
    const card = document.createElement("div");
    card.classList.add("book-card");

    const title = document.createElement("h3");
    title.textContent = book.bookName;
    card.appendChild(title);

    const author = document.createElement("p");
    author.textContent = `By: ${book.author}`;
    card.appendChild(author);

    const pages = document.createElement("p");
    pages.textContent = `No. of pages: ${book.pages}`;
    card.appendChild(pages);

    const readStatus = document.createElement("p");
    readStatus.textContent = book.read
      ? "Status: Read"
      : "Status: Not read yet";
    card.appendChild(readStatus);

    const cardActions = document.createElement("div");
    cardActions.classList.add("card-actions");

    const readBtn = document.createElement("button");
    readBtn.classList.add("read-btn");
    readBtn.textContent = book.read ? "Mark Unread" : "Mark Read";
    readBtn.dataset.id = book.id;
    cardActions.appendChild(readBtn);

    const deleteBtn = document.createElement("button");
    deleteBtn.classList.add("delete-btn");
    deleteBtn.textContent = "Delete";
    deleteBtn.dataset.id = book.id;
    cardActions.appendChild(deleteBtn);

    card.appendChild(cardActions);
    contentBox.appendChild(card);
  });

  attachReadListeners();
  attachDeleteListeners();
}

function attachReadListeners() {
  const readButtons = document.querySelectorAll(".read-btn");
  readButtons.forEach((button) => {
    button.addEventListener("click", (e) => {
      const bookIdToChange = e.target.dataset.id;
      let foundBook = library.find((b) => b.id === bookIdToChange);
      if (foundBook) {
        foundBook.read = !foundBook.read; // Toggles boolean back and forth
        addToUi();
      }
    });
  });
}

function attachDeleteListeners() {
  const deleteButtons = document.querySelectorAll(".delete-btn");
  deleteButtons.forEach((button) => {
    button.addEventListener("click", (e) => {
      const toDeleteId = e.target.dataset.id;
      library = library.filter((book) => book.id !== toDeleteId);
      addToUi();
    });
  });
}

function getForm() {
  const nameInput = document.querySelector("#book-name");
  const authorInput = document.querySelector("#author");
  const pagesInput = document.querySelector("#pages");
  const hasReadInput = document.querySelector('input[name="hasRead"]:checked');

  if (!nameInput.value || !authorInput.value || !pagesInput.value) return;

  const read = hasReadInput.value === "yes";

  const newBook = new Book(
    nameInput.value,
    authorInput.value,
    pagesInput.value,
    read,
  );
  library.push(newBook);
  addToUi();

  document.querySelector("#book-form").reset();
  document.querySelector("#input-book").close();
}

submit.addEventListener("click", (event) => {
  event.preventDefault();
  getForm();
});
