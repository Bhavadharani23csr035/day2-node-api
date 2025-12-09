const express = require("express");
const app = express();
const port = 3000;

app.use(express.json());


let employees = [
    { id: 1, name: "Bhava", role: "Manager", address: "Chennai", salary: 50000 },
    { id: 2, name: "Deepika", role: "Developer", address: "Erode", salary: 35000 },
    { id: 3, name: "Boomika", role: "Tester", address: "Coimbatore", salary: 30000 }
];


app.get("/employees", (req, res) => {
    res.status(200).json(employees);
});


app.get("/employee/:id", (req, res) => {
    const id = Number(req.params.id);
    const emp = employees.find(e => e.id === id);

    if (!emp) {
        return res.status(404).json({ message: "Employee not found" });
    }

    res.status(200).json(emp);
});


app.post("/addemployee", (req, res) => {
    const { id, name, role, address, salary } = req.body;

    
    if (!id || !name || !role || !address || !salary) {
        return res.status(400).json({ message: "All fields are required" });
    }

    
    const exist = employees.find(e => e.id === id);
    if (exist) {
        return res.status(400).json({ message: "Employee with this ID already exists" });
    }

    const newEmp = { id, name, role, address, salary };
    employees.push(newEmp);

    res.status(201).json({
        message: "Employee added successfully",
        employees
    });
});


app.put("/updateemployee/:id", (req, res) => {
    const id = Number(req.params.id);
    const index = employees.findIndex(e => e.id === id);

    if (index === -1) {
        return res.status(404).json({ message: "Employee not found" });
    }

    const { name, role, address, salary } = req.body;

    employees[index] = {
        id,
        name: name || employees[index].name,
        role: role || employees[index].role,
        address: address || employees[index].address,
        salary: salary || employees[index].salary
    };

    res.status(200).json({
        message: "Employee updated successfully",
        employees
    });
});


app.delete("/deleteemployee/:id", (req, res) => {
    const id = Number(req.params.id);
    const beforeDelete = employees.length;

    employees = employees.filter(e => e.id !== id);

    if (employees.length === beforeDelete) {
        return res.status(404).json({ message: "Employee not found" });
    }

    res.status(200).json({
        message: "Employee deleted successfully",
        employees
    });
});


app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
