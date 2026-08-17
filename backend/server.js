const express = require('express');
const path = require('path');
const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, '../frontend')));
const complaints = [
    {
        id: 1,
        residentName: "Rahul",
        apartment: "A-101",
        complaint: "Water leakage",
        priority: "High",
        category: "Plumbing",
        status: "Pending"
    },
    {
        id: 2,
        residentName: "Priya",
        apartment: "B-202",
        complaint: "Lift not working",
        priority: "High",
        category: "Maintenance",
        status: "Resolved"
    }
];

app.get("/complaints", (req, res) => {
    res.json(complaints);
});
let nextId = 3;
app.post("/complaints", (req, res) => {
    const { residentName, apartment, complaint, priority, category } = req.body;

    if (!residentName || !apartment || !complaint) {
        return res.status(400).json({
            message: "Resident name, apartment and complaint are required"
        });
    }

    const newComplaint = {
        id: nextId++,
        residentName: residentName,
        apartment: apartment,
        complaint: complaint,
        priority: priority,
        category: category,
        status: "Pending"
    };

    complaints.push(newComplaint);

    res.status(201).json(newComplaint);
});
app.put("/complaints/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const complaint = complaints.find(c => c.id === id);

    if (!complaint) {
        return res.status(404).json({ message: "Complaint not found" });
    }

    const { status } = req.body;

    if (!status) {
        return res.status(400).json({ message: "Status is required" });
    }

    complaint.status = status;

    res.status(200).json(complaint);
});
app.delete("/complaints/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const index = complaints.findIndex(c => c.id === id);

    if (index === -1) {
        return res.status(404).json({ message: "Complaint not found" });
    }

    const deletedComplaint = complaints.splice(index, 1);

    res.status(200).json({
        message: "Complaint deleted successfully",
        complaint: deletedComplaint[0]
    });
});
const port = 3000;
app.use((req, res) => {
    res.status(404).json({
        message: "Route not found"
    });
});
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});