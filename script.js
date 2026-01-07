const API_KEY = "AIzaSyCgdttaxH8uBFAeXRqh3jky_7Rq2wBFhyA";

const bookList = document.getElementById("bookList");
const todoList = document.getElementById("todoList");
const message = document.getElementById("message");

const allowedCategories = ["html", "css", "javascript", "python", "ai"];

async function searchBooks() {
    const query = document.getElementById("searchInput").value.trim().toLowerCase();
    bookList.innerHTML = "";
    message.textContent = "";

    // Validation
    if (!allowedCategories.includes(query)) {
        message.textContent = "Search only HTML, CSS, JavaScript, Python, AI";
        setTimeout(() => message.textContent = "", 3000);
        return;
    }

    try {
        const response = await fetch(
            `https://www.googleapis.com/books/v1/volumes?q=${query}&key=${API_KEY}`
        );
        const data = await response.json();

        if (!data.items) {
            message.textContent = "No books found.";
            return;
        }

        data.items.slice(0, 8).forEach(book => {
            const info = book.volumeInfo;
            const sale = book.saleInfo;

            const title = info.title || "No title";
            const author = info.authors ? info.authors.join(", ") : "Unknown";
            const image = info.imageLinks?.thumbnail || "";
            const price = sale?.listPrice
                ? `${sale.listPrice.amount} ${sale.listPrice.currencyCode}`
                : "Free / Not for sale";

            const div = document.createElement("div");
            div.className = "book";
            div.innerHTML = `
                <img src="${image}" alt="${title}">
                <h4>${title}</h4>
                <p>${author}</p>
                <p>💰 ${price}</p>
                <button onclick="addToTodo('${title}')">📌 Add</button>
            `;
            bookList.appendChild(div);
        });

    } catch (error) {
        message.textContent = "Error fetching books.";
        console.error(error);
    }
}

function addToTodo(title) {
    const li = document.createElement("li");
    li.innerHTML = `
        ${title}
        <button onclick="this.parentElement.remove()">❌</button>
    `;
    todoList.appendChild(li);
}
