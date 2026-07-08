import mongoose from 'mongoose';
import bcrypt from 'bcrypt';
import Admin from './models/adminSchema.js';
import Student from './models/studentSchema.js';
import Teacher from './models/teacherSchema.js';
import Sclass from './models/sclassSchema.js';
import Subject from './models/subjectSchema.js';
import dotenv from 'dotenv';

dotenv.config();

const initData = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URL);
        console.log('Connected to MongoDB');

        const adminExists = await Admin.findOne({ email: 'admin@school.com' });
        if (!adminExists) {
            const admin = new Admin({
                name: 'Admin',
                email: 'admin@school.com',
                password: '123456',
                schoolName: 'Sunnydale High'
            });
            await admin.save();
            console.log('Admin created:', admin._id);
        } else {
            console.log('Admin already exists');
        }

        const sclassExists = await Sclass.findOne({ sclassName: 'Class 10-A' });
        let classId;
        if (!sclassExists) {
            const sclass = new Sclass({
                sclassName: 'Class 10-A',
                school: (await Admin.findOne({ email: 'admin@school.com' }))._id
            });
            await sclass.save();
            classId = sclass._id;
            console.log('Class created:', classId);
        } else {
            classId = sclassExists._id;
            console.log('Class already exists');
        }

        const subjectExists = await Subject.findOne({ subName: 'Mathematics' });
        let subjectId;
        if (!subjectExists) {
            const subject = new Subject({
                subName: 'Mathematics',
                sessions: 20,
                sclass: classId,
                school: (await Admin.findOne({ email: 'admin@school.com' }))._id
            });
            await subject.save();
            subjectId = subject._id;
            console.log('Subject created:', subjectId);
        } else {
            subjectId = subjectExists._id;
            console.log('Subject already exists');
        }

        const studentExists = await Student.findOne({ rollNum: '001' });
        if (!studentExists) {
            const salt = await bcrypt.genSalt(10);
            const hashedPass = await bcrypt.hash('123456', salt);
            const student = new Student({
                name: 'John Doe',
                rollNum: '001',
                email: 'john@school.com',
                password: hashedPass,
                school: (await Admin.findOne({ email: 'admin@school.com' }))._id,
                sclass: classId
            });
            await student.save();
            console.log('Student created:', student._id);
        } else {
            console.log('Student already exists');
        }

        const teacherExists = await Teacher.findOne({ email: 'teacher@school.com' });
        if (!teacherExists) {
            const salt = await bcrypt.genSalt(10);
            const hashedPass = await bcrypt.hash('123456', salt);
            const teacher = new Teacher({
                name: 'Jane Smith',
                email: 'teacher@school.com',
                password: hashedPass,
                school: (await Admin.findOne({ email: 'admin@school.com' }))._id,
                teachSubject: subjectId,
                teachSclass: classId
            });
            await teacher.save();
            await Subject.findByIdAndUpdate(subjectId, { teacher: teacher._id });
            console.log('Teacher created:', teacher._id);
        } else {
            console.log('Teacher already exists');
        }

        console.log('\n✅ Initial data created successfully!');
        console.log('\n📋 Test Accounts:');
        console.log('=================');
        console.log('Admin:');
        console.log('  Email: admin@school.com');
        console.log('  Password: 123456');
        console.log('\nStudent:');
        console.log('  Roll Number: 001');
        console.log('  Name: John Doe');
        console.log('  Password: 123456');
        console.log('\nTeacher:');
        console.log('  Email: teacher@school.com');
        console.log('  Password: 123456');

        process.exit(0);
    } catch (error) {
        console.error('Error:', error);
        process.exit(1);
    }
};

initData();
