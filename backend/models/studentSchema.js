import mongoose from 'mongoose';

const studentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    rollNum: {
        type: String,
        required: true,
        unique: true
    },
    school: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Admin",
        required: true
    },
    sclass: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Sclass",
        required: true
    },
    examResult: [{
        subject: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Subject"
        },
        marks: Number,
        totalMarks: Number
    }],
    subjectAttendance: [{
        subName: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Subject"
        },
        date: {
            type: Date,
            default: Date.now
        },
        status: {
            type: String,
            enum: ["Present", "Absent"]
        }
    }]
});

export default mongoose.model("Student", studentSchema);