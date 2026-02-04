const form = document.getElementById("leadForm");
const tableBody = document.getElementById("leadTableBody");
const API_URL = "http://localhost:5000/leads";

// Load leads on page load
document.addEventListener("DOMContentLoaded", loadLeads);

async function loadLeads() {
    const res = await fetch(API_URL);
    const leads = await res.json();
    tableBody.innerHTML = "";

    leads.forEach(lead => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${lead.name}</td>
            <td>${lead.email}</td>
            <td>${lead.source}</td>
            <td>${lead.status}</td>
            <td>${lead.notes || ""}</td>
            <td>
                <button onclick="deleteLead('${lead._id}')">Delete</button>
            </td>
        `;
        tableBody.appendChild(row);
    });
}

form.addEventListener("submit", async function (e) {
    e.preventDefault();

    const lead = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        source: document.getElementById("source").value,
        status: document.getElementById("status").value,
        notes: document.getElementById("notes").value
    };

    await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(lead)
    });

    form.reset();
    loadLeads();
});

async function deleteLead(id) {
    await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    loadLeads();
}
