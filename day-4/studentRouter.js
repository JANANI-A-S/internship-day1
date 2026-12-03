// import express from "express"
// const router = express.Router();
// const students = [
//     {id: 1,name:"Arun", department: "CSE"},
//     {id: 2,name:"Rahul", department: "ECE"},
//     {id: 3,name: "Priya", department: "IT"}
// ];
//  router.get('/', (req, res) => {
//     res.json(students);
// });


// router.post('/', (req, res) => {
//     students.push(req.body);
//     res.json(students);
// });


// router.put('/:id', (req, res) => {
//     const student = students.find(s => s.id == req.params.id);

//     student.name = req.body.name;
//     student.department = req.body.department;

//     res.json(student);
// });
  
//  export default router; 


import express from 'express';

const router = express.Router();

let students = [
    { id: 1, name: "Kavi", email: "kavi@gmail.com" },
    { id: 2, name: "Kas", email: "libi@gmail.com" },
    { id: 3, name: "jana", email: "kamali@gmail.com" }
];

// GET - Display all students
router.get('/', (req, res) => {
    res.json(students);
});

// POST - Add a new student
router.post('/', (req, res) => {
    const newStudent = {
        id: students.length + 1,
        name: req.body.name,
        email: req.body.email
    };

    students.push(newStudent);

    res.status(201).json({
        message: "Student added successfully",
        student: newStudent
    });
});

// PUT - Update student
router.put('/:id', (req, res) => {
    const id = Number(req.params.id);

    const student = students.find(s => s.id === id);

    if (!student) {
        return res.status(404).json({ message: "Student not found" });
    }

    student.name = req.body.name;
    student.email = req.body.email;

    res.json({
        message: "Student updated successfully",
        student
    });
});

// DELETE - Delete student
router.delete('/:id', (req, res) => {
    const id = Number(req.params.id);

    const student = students.find(s => s.id === id);

    if (!student) {
        return res.status(404).json({ message: "Student not found" });
    }

    students = students.filter(s => s.id !== id);

    res.json({
        message: "Student deleted successfully"
    });
});

export default router;