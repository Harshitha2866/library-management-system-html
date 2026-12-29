
// CHECK LOGIN

const currentUser = requireLogin();

if (!currentUser) {
    throw new Error("Login required");
}

// IDENTIFY CURRENT PAGE

const pageMode = document.body.dataset.page || "admin";


// LOAD BOOKS

async function loadBooks() {

    try {

        const response = await fetchWithAuth(API_URL);
        const books = await response.json();

        if (!response.ok) {
            alert(books.message || "Unable to load books.");
            return;
        }

        const tableBody = document.getElementById("bookTableBody");
        const actionsHeader = document.getElementById("actionsHeader");

        if (pageMode === "view" && currentUser.role === "user") {
            actionsHeader.style.display = "none";
        }

        tableBody.innerHTML = "";

        books.forEach(book => {

            const borrowedCopies =
                Number(book.total_copies) -
                Number(book.available_copies);

            // ADMIN ACTIONS

            let adminActions = "";

            if (currentUser.role === "admin") {

                adminActions = `
                    <button class="action-btn edit-btn"
                        onclick="editBook(${book.book_id})">
                        Edit
                    </button>

                    <button class="action-btn delete-btn"
                        onclick="deleteBook(${book.book_id})">
                        Delete
                    </button>
                `;
            }

            // STUDENT ACTIONS

            let userAction = "";

            if (currentUser.role === "user") {

                if (pageMode === "borrow") {

                    if (Number(book.borrowed_by_me) === 1) {

                        userAction = `
                            <span class="not-available">
                                Already Borrowed
                            </span>
                        `;

                    } else if (Number(book.available_copies) > 0) {

                        userAction = `
                            <button class="action-btn borrow-btn"
                                onclick="borrowBook(${book.book_id})">
                                Borrow
                            </button>
                        `;

                    } else {

                        userAction = `
                            <span class="not-available">
                                Not Available
                            </span>
                        `;
                    }
                }
            }

            // CREATE TABLE ROW

            tableBody.innerHTML += `
                <tr>
                    <td>${book.book_id}</td>
                    <td>${escapeHtml(book.title)}</td>
                    <td>${escapeHtml(book.author)}</td>
                    <td>₹${book.price}</td>
                    <td>${book.total_copies}</td>
                    <td>${book.available_copies}</td>
                    <td>${borrowedCopies}</td>
                    <td style="${pageMode === "view" && currentUser.role === "user" ? "display:none;" : ""}">
                        ${adminActions}
                        ${userAction}
                    </td>
                </tr>
            `;
        });

    } catch (error) {

        console.error("Load Books Error:", error);

        alert("Unable to load books.");
    }
}


// ESCAPE HTML

function escapeHtml(value) {

    return String(value ?? "")
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");
}


// SEARCH BOOKS

function searchBooks() {

    const input = document
        .getElementById("searchInput")
        .value
        .toLowerCase();

    const rows = document.querySelectorAll("#bookTableBody tr");

    rows.forEach(row => {

        const rowText = row.innerText.toLowerCase();

        row.style.display =
            rowText.includes(input) ? "" : "none";
    });
}


// EDIT BOOK - ADMIN ONLY

function editBook(id) {

    if (currentUser.role !== "admin") {
        alert("Only admin can edit books.");
        return;
    }

    window.location.href = `edit-book.html?id=${id}`;
}


// DELETE BOOK - ADMIN ONLY

async function deleteBook(id) {

    if (currentUser.role !== "admin") {
        alert("Only admin can delete books.");
        return;
    }

    const confirmDelete = confirm(
        "Are you sure you want to delete this book?"
    );

    if (!confirmDelete) return;

    try {

        const response = await fetchWithAuth(
            `${API_URL}/${id}`,
            { method: "DELETE" }
        );

        const data = await response.json();

        alert(data.message);

        if (response.ok) {
            loadBooks();
        }

    } catch (error) {

        console.error("Delete Book Error:", error);

        alert("Unable to connect to the server.");
    }
}


// BORROW BOOK - USER ONLY

async function borrowBook(id) {

    if (currentUser.role !== "user") {
        alert("Only users can borrow books.");
        return;
    }

    try {

        const response = await fetchWithAuth(
            `${API_URL}/${id}/borrow`,
            { method: "PUT" }
        );

        const data = await response.json();

        alert(data.message);

        if (response.ok) {
            loadBooks();
        }

    } catch (error) {

        console.error("Borrow Book Error:", error);

        alert("Unable to connect to the server.");
    }
}


// LOAD BOOKS WHEN PAGE OPENS

loadBooks();
