import Subject from '../models/subjectSchema.js';
import Teacher from '../models/teacherSchema.js';
import Student from '../models/studentSchema.js';

const subjectCreate = async (req, res) => {
    try {
        const subjects = req.body.subjects.map((subject) => ({
            subName: subject.subName,
            sessions: subject.sessions,
        }));

        const newSubjects = subjects.map((subject) => ({
            ...subject,
            sclass: req.body.sclass,
            school: req.body.adminID,
        }));

        const result = await Subject.insertMany(newSubjects);
        res.send(result);
    } catch (err) {
        res.status(500).json(err);
    }
};

const allSubjects = async (req, res) => {
    try {
        const subjects = await Subject.find({ school: req.params.id })
            .populate("sclass", "sclassName");
        if (subjects.length > 0) {
            res.send(subjects);
        } else {
            res.send({ message: "No subjects found" });
        }
    } catch (err) {
        res.status(500).json(err);
    }
};

const classSubjects = async (req, res) => {
    try {
        const subjects = await Subject.find({ sclass: req.params.id });
        if (subjects.length > 0) {
            res.send(subjects);
        } else {
            res.send({ message: "No subjects found" });
        }
    } catch (err) {
        res.status(500).json(err);
    }
};

const freeSubjectList = async (req, res) => {
    try {
        const subjects = await Subject.find({ sclass: req.params.id, teacher: { $exists: false } });
        if (subjects.length > 0) {
            res.send(subjects);
        } else {
            res.send({ message: "No subjects found" });
        }
    } catch (err) {
        res.status(500).json(err);
    }
};

const getSubjectDetail = async (req, res) => {
    try {
        let subject = await Subject.findById(req.params.id);
        if (subject) {
            subject = await subject.populate("sclass", "sclassName");
            subject = await subject.populate("teacher", "name");
            res.send(subject);
        } else {
            res.send({ message: "No subject found" });
        }
    } catch (err) {
        res.status(500).json(err);
    }
};

const deleteSubject = async (req, res) => {
    try {
        const deletedSubject = await Subject.findByIdAndDelete(req.params.id);

        await Teacher.updateOne(
            { teachSubject: deletedSubject._id },
            { $unset: { teachSubject: 1 } }
        );

        await Student.updateMany(
            {},
            { $pull: { examResult: { subject: deletedSubject._id } } }
        );

        await Student.updateMany(
            {},
            { $pull: { subjectAttendance: { subName: deletedSubject._id } } }
        );

        res.send(deletedSubject);
    } catch (error) {
        res.status(500).json(error);
    }
};

const deleteSubjects = async (req, res) => {
    try {
        const subjects = await Subject.find({ school: req.params.id });
        const subjectIds = subjects.map(s => s._id);

        const deletedSubjects = await Subject.deleteMany({ school: req.params.id });

        await Teacher.updateMany(
            { teachSubject: { $in: subjectIds } },
            { $unset: { teachSubject: 1 } }
        );

        await Student.updateMany(
            {},
            { $set: { examResult: [], subjectAttendance: [] } }
        );

        res.send(deletedSubjects);
    } catch (error) {
        res.status(500).json(error);
    }
};

const deleteSubjectsByClass = async (req, res) => {
    try {
        const subjects = await Subject.find({ sclass: req.params.id });
        const subjectIds = subjects.map(s => s._id);

        const deletedSubjects = await Subject.deleteMany({ sclass: req.params.id });

        await Teacher.updateMany(
            { teachSubject: { $in: subjectIds } },
            { $unset: { teachSubject: 1 } }
        );

        await Student.updateMany(
            {},
            { $pull: { examResult: { subject: { $in: subjectIds } } } }
        );

        await Student.updateMany(
            {},
            { $pull: { subjectAttendance: { subName: { $in: subjectIds } } } }
        );

        res.send(deletedSubjects);
    } catch (error) {
        res.status(500).json(error);
    }
};

export { subjectCreate, freeSubjectList, classSubjects, getSubjectDetail, deleteSubjectsByClass, deleteSubjects, deleteSubject, allSubjects };