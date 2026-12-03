// import mongoose from "mongoose";


// const collegeSchema = new mongoose.Schema({

//     name: {
//         type: String,
//         required: true
//     },

//     age: {
//         type: Number,
//         required: true
//     },

//     email: {
//         type: String,
//         required: true,
//         unique: true
//     },

//     role: {
//         type: String,
//         enum: ["student", "faculty"],
//         required: true
//     }

// });


// const College = mongoose.model("College", collegeSchema);

// export default College;

import mongoose from 'mongoose';


const studentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    age: {
        type: Number,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    role: {
        type: String,
        enum: ['student', 'faculty'],
        required: true
    }
});

// 2. Create Model
const Student = mongoose.model('Student', studentSchema);


const createStudent = async () => {
    const student = await Student.create({
        name: 'jana',
        age: 18,
        email: 'jana@gmail.com',
        role: 'student'
    });
    console.log(student);
};


const findStudents = async () => {
    const students = await Student.find();
    console.log(students);
};


const findOneStudent = async () => {
    const student = await Student.findOne({ name: 'jana' });
    console.log(student);
};


const findStudentById = async (id) => {
    const student = await Student.findById(id);
    console.log(student);
};


const updateStudent = async (id) => {
    const student = await Student.findByIdAndUpdate(
        id,
        { age: 20 },
        { new: true }
    );
    console.log(student);
};


const deleteStudent = async (id) => {
    const student = await Student.findByIdAndDelete(id);
    console.log(student);
};


export {
    Student,
    createStudent,
    findStudents,
    findOneStudent,
    findStudentById,
    updateStudent,
    deleteStudent
};