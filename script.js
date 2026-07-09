const myLibrary = []

function Book(title,author,pages,read){
    this.id = crypto.randomUUID();
    this.title =title;
    this.author = author;
    this.pages = pages;
    this.read =read;

    this.info = function(){
        console.log(this.title+" by "+this.author+", "+this.pages+" pages,"+this.read);
    };

}

function addBookToLibrary(title,author,pages,read){
    book =  new Book(title,author,pages,read);
    myLibrary.push(book);
}

//addBookToLibrary("The Hobbit","J.R.R. Tolkien", "295", "not read yet");


console.log(myLibrary)

function displayBooks(){

    const body = document.querySelector("#container");
    const tableBoody =  document.querySelector(".tbody");
    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete Book";

    for (let i = 0; i < myLibrary.length; i++){
        const tableRow = document.createElement("tr");

        const tableID =  document.createElement("td")
        tableID.textContent = myLibrary[i]["id"];
        tableRow.appendChild(tableID);

        const title =  document.createElement("td")
        title.textContent = myLibrary[i]["title"];
        tableRow.appendChild(title);

        const author =  document.createElement("td")
        author.textContent = myLibrary[i]["author"];
        tableRow.appendChild(author);

        const pages =  document.createElement("td")
        pages.textContent = myLibrary[i]["pages"];
        tableRow.appendChild(pages);

        const read =  document.createElement("td")
        read.textContent = myLibrary[i]["read"];
        tableRow.appendChild(read);

        const del = document.createElement("td")
        del.appendChild(deleteButton)
        tableRow.appendChild(del);
        tableBoody.appendChild(tableRow);
        

    }
    
}

displayBooks()

const addBook = document.getElementById("addBook");
const favDialog = document.getElementById("favDialog");
const confirmBtn = document.getElementById("confirmBtn");
const cancel = document.getElementById("cancel");
const title = document.getElementById("title");
const author = document.getElementById("author");
const pages = document.getElementById("pages");
const read = document.getElementById("read");

addBook.addEventListener("click", () => {
    title.value = "";
    author.value = "";
    pages.value = "";
    read.value = "";
  favDialog.showModal();
});

confirmBtn.addEventListener("click",() => {
    event.preventDefault();
    addBookToLibrary(title.value,author.value, pages.value, read.value);
    title.textContent = "";
    author.textContent = "";
    pages.textContent = "";
    read.textContent = "";
    favDialog.close();
    displayBooks()
});

cancel.addEventListener("click", (e) => {
  favDialog.close();
});