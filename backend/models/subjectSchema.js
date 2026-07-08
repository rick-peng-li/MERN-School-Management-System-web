import mongoose from 'mongoose';

const subjectSchema = new mongoose.Schema({
    subName: {
        type: String,
        required: true
    },
    sessions: {
        type: Number,
        required: true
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
    teacher: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Teacher",
        default: null
    }
});

export default mongoose.model("Subject", subjectSchema);