const toastContainer = document.createElement("div");
toastContainer.id = "toastContainer";
document.body.appendChild(toastContainer);

let confirmCallback = null;

function showNotification(message, type = "success") {

    const toast = document.createElement("div");

    toast.className = `toast-message ${type}`;

    toast.innerHTML = `
        <span>${message}</span>
        <button>&times;</button>
    `;

    toast.querySelector("button").addEventListener("click", () => {
        toast.remove();
    });

    toastContainer.appendChild(toast);

    setTimeout(() => {
        toast.classList.add("show");
    }, 100);

    setTimeout(() => {

        toast.classList.remove("show");

        setTimeout(() => {
            toast.remove();
        }, 300);

    }, 3000);

}

function showConfirm(message, callback) {

    confirmCallback = callback;

    document.getElementById("confirmMessage").textContent = message;

    const modal = new bootstrap.Modal(
        document.getElementById("confirmModal")
    );

    modal.show();

    document.getElementById("confirmBtn").onclick = () => {

        modal.hide();

        if (confirmCallback) {
            confirmCallback();
        }

    };

}

function formatDate(date) {

    return new Date(date).toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric"
    });

}

async function fetchData(url, options = {}) {

    try {

        const response = await fetch(url, options);

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message);
        }

        return data;

    } catch (error) {

        showNotification(error.message, "danger");

        throw error;

    }

}