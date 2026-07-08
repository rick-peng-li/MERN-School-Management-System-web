import mongoose from 'mongoose';

const sclassSchema = new mongoose.Schema({
    sclassName: {
        type: String,
        required: true
    },
    school: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Admin",
        required: true
    }
});

export default mongoose.model("Sclass", sclassSchema);