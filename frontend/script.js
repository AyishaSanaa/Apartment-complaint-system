const complaintForm = document.getElementById("complaintForm");
const complaintsList = document.getElementById("complaintsList");

async function loadComplaints() {
    const response = await fetch("/complaints");
    const complaints = await response.json();

    complaintsList.innerHTML = "";

    complaints.forEach(complaint => {
        const card = document.createElement("div");
        card.className = "complaint-card";

        card.innerHTML = `
            <h3>Complaint #${complaint.id}</h3>
            <p><strong>Resident:</strong> ${complaint.residentName}</p>
            <p><strong>Apartment:</strong> ${complaint.apartment}</p>
            <p><strong>Complaint:</strong> ${complaint.complaint}</p>
            <p><strong>Priority:</strong> ${complaint.priority||"Not specified"}</p>
            <p><strong>Category:</strong> ${complaint.category||"Not specified"}</p>
            <p><strong>Status:</strong> ${complaint.status}</p>

            ${complaint.status === "Pending"
    ? `<button onclick="updateStatus(${complaint.id})">Mark as Resolved</button>`
    : `<p><strong>Resolved ✅</strong></p>`
}

<button onclick="deleteComplaint(${complaint.id})">
    Delete
</button>
        `;

        complaintsList.appendChild(card);
    });
}

complaintForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const residentName = document.getElementById("residentName").value.trim();
    const apartment = document.getElementById("apartment").value.trim();
    const complaint = document.getElementById("complaint").value.trim();
    const priority = document.getElementById("priority").value;
    const category = document.getElementById("category").value;

    if (!residentName || !apartment || !complaint) {
        alert("Please fill in all fields.");
        return;
    }

    const response = await fetch("/complaints", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            residentName,
            apartment,
            complaint,
            priority,
            category
        })
    });

    if (response.ok) {
        alert("Complaint submitted successfully!");
        complaintForm.reset();
        loadComplaints();
    }
});

async function updateStatus(id) {
    const response = await fetch(`/complaints/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            status: "Resolved"
        })
    });

    if (response.ok) {
        alert("Complaint marked as resolved!");
        loadComplaints();
    }
}

async function deleteComplaint(id) {
    const response = await fetch(`/complaints/${id}`, {
        method: "DELETE"
    });

    if (response.ok) {
        alert("Complaint deleted successfully!");
        loadComplaints();
    }
}

loadComplaints();