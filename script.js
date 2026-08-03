const myLibrary = []
const addBook = document.getElementById("addBook");
const favDialog = document.getElementById("favDialog");
const confirmBtn = document.getElementById("confirmBtn");
const cancel = document.getElementById("cancel");
let helper = "";


function Book(title, author, pages, read) {
    this.id = crypto.randomUUID();
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;

    this.info = function () {
        console.log(this.title + " by " + this.author + ", " + this.pages + " pages," + this.read);
    };

}
Book.prototype.readStatus = function () {
    //console.log(this.read);
    if (this.read == "Read")
        this.read = "Not Read";
    else
        this.read = "Read";
    
    //console.log(this.read);
};

function addBookToLibrary(title, author, pages, read) {
    book = new Book(title, author, pages, read);
    myLibrary.push(book);
}

function displayBooks() {

    const body = document.querySelector("#container");
    const tableBoody = document.querySelector(".tbody");
    while (tableBoody.rows.length > 0) {
        tableBoody.deleteRow(0); // Remapping shifts the next row to index 0
    }

    for (let i = 0; i < myLibrary.length; i++) {
        const tableRow = document.createElement("tr");
        const tableID = document.createElement("td")
        tableID.textContent = myLibrary[i]["id"];
        tableRow.appendChild(tableID);

        const title = document.createElement("td")
        title.textContent = myLibrary[i]["title"];
        tableRow.appendChild(title);

        const author = document.createElement("td")
        author.textContent = myLibrary[i]["author"];
        tableRow.appendChild(author);

        const pages = document.createElement("td")
        pages.textContent = myLibrary[i]["pages"];
        tableRow.appendChild(pages);

        const read = document.createElement("td")
        read.textContent = myLibrary[i]["read"];
        tableRow.appendChild(read);

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete Book";

        const readb = document.createElement("button");
        readb.textContent = "Read Status";

        const del = document.createElement("td");
        deleteButton.setAttribute("id", "delete");
        deleteButton.setAttribute("data-id", myLibrary[i]["id"]);
        del.appendChild(deleteButton);
        tableRow.appendChild(del);

        const readbut = document.createElement("td")
        readb.setAttribute("id", "readStatus");
        readb.setAttribute("data-id", myLibrary[i]["id"]);
        readbut.appendChild(readb);
        tableRow.appendChild(readbut);


        tableBoody.appendChild(tableRow);
        deletebooks();


    }

}

function addBookS() {
    const title = document.getElementById("title");
    const author = document.getElementById("author");
    const pages = document.getElementById("pages");
    const read = document.getElementById("read");
    addBookToLibrary(title.value, author.value, pages.value, read.value);
    title.value = "";
    author.value = "";
    pages.value = "";
    read.value = "";
}


addBook.addEventListener("click", () => {

    favDialog.showModal();
});

confirmBtn.addEventListener("click", () => {
    event.preventDefault();
    addBookS();
    displayBooks();
    favDialog.close();

});

cancel.addEventListener("click", (e) => {
    favDialog.close();
});

function deletebooks() {
    
    const buttons = document.querySelectorAll("button");

    buttons.forEach((button) => {
        button.addEventListener("click", () => {

            for (let i = 0; i < myLibrary.length; i++) {
                if (button.id == "delete") {
                    if (button.dataset.id == myLibrary[i]["id"]) {
                        myLibrary.indexOf(i);
                        myLibrary.splice(i, 1);
                        console.log("Here 1");
                        break;
                        
                    }

                } else if(button.id == "readStatus"){
                    console.log(helper);
                    if (helper == button.dataset.id){
                        helper = "";
                        break;
                    }
                    else if (button.dataset.id == myLibrary[i]["id"]) {
                        console.log(button.dataset.id);
                        console.log(myLibrary[i]["id"]);
                        myLibrary[i].readStatus();
                        helper = button.dataset.id;
                        break;
                        
                        
                    }

                }


            }
            displayBooks();
        });
    });

}

addBookToLibrary("Ualalapi","Paulina Chiziane","300","Read");
addBookToLibrary("Entre as Memorias Silenciadas","Ungulani Ba kha Khosa","300","Read");
displayBooks()