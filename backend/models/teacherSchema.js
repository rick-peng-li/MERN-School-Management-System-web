import mongoose from 'mongoose';

const teacherSchema = new mongoose.Schema({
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
    school: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Admin",
        required: true
    },
    teachSclass: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Sclass",
        required: true
    },
    teachSubject: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Subject",
        required: true
    },
    attendance: [{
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

export default mongoose.model("Teacher", teacherSchema);