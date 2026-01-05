const books = {
    AI: ["Artificial Intelligence Basics", "Machine Learning Guide"],
    JAVASCRIPT: ["JavaScript Essentials", "Advanced JavaScript"],
    HTML: ["HTML for Beginners", "HTML5 Mastery"],
    CSS: ["CSS Design Guide", "Flexbox & Grid"],
    PYTHON: ["Python Crash Course", "Advanced Python"],
};

const bookList = document.getElementById("bookList");
const todoList = document.getElementById("todoList");

function searchBooks() {
    const input = document.getElementById("searchInput").value.trim().toLowerCase();
    const message = document.getElementById("message");

    bookList.innerHTML = "";
    message.textContent = "";

    // Map lowercase input to actual object keys
    const categoryMap = {
        html: "HTML",
        css: "CSS",
        javascript: "JavaScript",
        python: "Python",
        ai: "AI"
    };

    // ❌ Invalid input
    if (!categoryMap[input]) {
        message.textContent = "Search only HTML, CSS, JavaScript, Python, AI";
        setTimeout(() => message.textContent = "", 3000)
        return;
    }

    // ✅ Valid input
    const category = categoryMap[input];

    books[category].forEach(book => {
        const li = document.createElement("li");
        li.innerHTML = `
            ${book}
            <button onclick="addToTodo('${book}')">Add</button>
        `;
        bookList.appendChild(li);
    });
}



function addToTodo(book) {
    const li = document.createElement("li");
    li.innerHTML = `
        <span>${book}</span>
        <div class="action-btns">
            <button onclick="toggleRead(this)">Read</button>
            <button onclick="removeBook(this)">Delete</button>
        </div>
    `;
    todoList.appendChild(li);
}

function toggleRead(btn) {
    btn.parentElement.previousElementSibling.classList.toggle("read");
}

function removeBook(btn) {
    btn.closest("li").remove();
}
