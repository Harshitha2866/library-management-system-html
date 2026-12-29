
const currentUser = requireLogin("user");

const tableBody = document.getElementById("myRentalsTableBody");

// Load the logged-in student's borrowed books
async function loadMyRentals() {

    if (!currentUser) return;

    try {

        const response = await fetch(`${API_URL}/my-rentals`, {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${localStorage.getItem("libraryToken")}`
            }
        });

        const rentals = await response.json();

        if (!response.ok) {
            throw new Error(rentals.message || "Unable to load borrowed books");
        }

        tableBody.innerHTML = "";

        if (rentals.length === 0) {

            tableBody.innerHTML = `
                <tr>
                    <td colspan="6">You have not borrowed any books.</td>
                </tr>
            `;

            return;
        }

        rentals.forEach(rental => {

            const row = document.createElement("tr");

            const borrowedDate = new Date(rental.rented_at)
                .toLocaleDateString();

            row.innerHTML = `
                <td>${rental.book_id}</td>
                <td>${escapeHtml(rental.title)}</td>
                <td>${escapeHtml(rental.author)}</td>
                <td>${borrowedDate}</td>
                <td>${rental.status}</td>
                <td>
                    <button onclick="returnBorrowedBook(${rental.book_id})">
                        Return Book
                    </button>
                </td>
            `;

            tableBody.appendChild(row);

        });

    } catch (error) {

        console.error("Error loading rentals:", error);

        tableBody.innerHTML = `
            <tr>
                <td colspan="6">Unable to load borrowed books.</td>
            </tr>
        `;
    }
}


// Return a borrowed book
async function returnBorrowedBook(bookId) {

    const confirmReturn = confirm("Are you sure you want to return this book?");

    if (!confirmReturn) return;

    try {

        const response = await fetch(`${API_URL}/${bookId}/return`, {
            method: "PUT",
            headers: {
                "Authorization": `Bearer ${localStorage.getItem("libraryToken")}`
            }
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Unable to return book");
        }

        alert("Book returned successfully!");

        loadMyRentals();

    } catch (error) {

        console.error("Return error:", error);

        alert(error.message);
    }
}


// Prevent HTML injection
function escapeHtml(value) {

    return String(value ?? "").replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}


// Load rentals when page opens
loadMyRentals();
