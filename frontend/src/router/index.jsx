import { createBrowserRouter, Navigate } from 'react-router-dom';
import Homepage from '@/pages/Homepage';
import ChooseUser from '@/pages/ChooseUser';
import LoginPage from '@/pages/LoginPage';
import AdminRegisterPage from '@/pages/admin/AdminRegisterPage';
import AdminDashboard from '@/pages/admin/AdminDashboard';
import AdminHomePage from '@/pages/admin/AdminHomePage';
import AdminProfile from '@/pages/admin/AdminProfile';
import ShowClasses from '@/pages/admin/classRelated/ShowClasses';
import AddClass from '@/pages/admin/classRelated/AddClass';
import ClassDetails from '@/pages/admin/classRelated/ClassDetails';
import ShowStudents from '@/pages/admin/studentRelated/ShowStudents';
import AddStudent from '@/pages/admin/studentRelated/AddStudent';
import ViewStudent from '@/pages/admin/studentRelated/ViewStudent';
import StudentAttendance from '@/pages/admin/studentRelated/StudentAttendance';
import StudentExamMarks from '@/pages/admin/studentRelated/StudentExamMarks';
import SeeComplains from '@/pages/admin/studentRelated/SeeComplains';
import ShowSubjects from '@/pages/admin/subjectRelated/ShowSubjects';
import SubjectForm from '@/pages/admin/subjectRelated/SubjectForm';
import ViewSubject from '@/pages/admin/subjectRelated/ViewSubject';
import ShowTeachers from '@/pages/admin/teacherRelated/ShowTeachers';
import AddTeacher from '@/pages/admin/teacherRelated/AddTeacher';
import TeacherDetails from '@/pages/admin/teacherRelated/TeacherDetails';
import ShowNotices from '@/pages/admin/noticeRelated/ShowNotices';
import AddNotice from '@/pages/admin/noticeRelated/AddNotice';
import StudentDashboard from '@/pages/student/StudentDashboard';
import StudentHomePage from '@/pages/student/StudentHomePage';
import StudentProfile from '@/pages/student/StudentProfile';
import StudentSubjects from '@/pages/student/StudentSubjects';
import ViewStdAttendance from '@/pages/student/ViewStdAttendance';
import StudentComplain from '@/pages/student/StudentComplain';
import TeacherDashboard from '@/pages/teacher/TeacherDashboard';
import TeacherHomePage from '@/pages/teacher/TeacherHomePage';
import TeacherProfile from '@/pages/teacher/TeacherProfile';
import TeacherClassDetails from '@/pages/teacher/TeacherClassDetails';
import TeacherViewStudent from '@/pages/teacher/TeacherViewStudent';
import TeacherComplain from '@/pages/teacher/TeacherComplain';
import Logout from '@/pages/Logout';
import ErrorPage from '@/components/ErrorPage';
import { ProtectRoute } from '@/components/ProtectRoute';

const router = createBrowserRouter([
  {
    path: '/',
    element: <Homepage />,
  },
  {
    path: '/choose',
    element: <ChooseUser visitor="user" />,
  },
  {
    path: '/chooseasguest',
    element: <ChooseUser visitor="guest" />,
  },
  {
    path: '/Adminlogin',
    element: <LoginPage user="Admin" />,
  },
  {
    path: '/Studentlogin',
    element: <LoginPage user="Student" />,
  },
  {
    path: '/Teacherlogin',
    element: <LoginPage user="Teacher" />,
  },
  {
    path: '/Adminregister',
    element: <AdminRegisterPage />,
  },
  {
    path: '/Admin',
    element: (
      <ProtectRoute role="Admin">
        <AdminDashboard />
      </ProtectRoute>
    ),
    children: [
      { index: true, element: <Navigate to="/Admin/dashboard" /> },
      { path: 'dashboard', element: <AdminHomePage /> },
      { path: 'profile', element: <AdminProfile /> },
      { path: 'classes', element: <ShowClasses /> },
      { path: 'classes/add', element: <AddClass /> },
      { path: 'classes/:id', element: <ClassDetails /> },
      { path: 'students', element: <ShowStudents /> },
      { path: 'students/add', element: <AddStudent /> },
      { path: 'students/:id', element: <ViewStudent /> },
      { path: 'students/attendance/:studentID/:subjectID', element: <StudentAttendance situation="Subject" /> },
      { path: 'students/marks/:studentID/:subjectID', element: <StudentExamMarks situation="Subject" /> },
      { path: 'students/complains', element: <SeeComplains /> },
      { path: 'subjects', element: <ShowSubjects /> },
      { path: 'subjects/add', element: <SubjectForm /> },
      { path: 'subjects/:id', element: <ViewSubject /> },
      { path: 'teachers', element: <ShowTeachers /> },
      { path: 'teachers/add', element: <AddTeacher /> },
      { path: 'teachers/:id', element: <TeacherDetails /> },
      { path: 'notices', element: <ShowNotices /> },
      { path: 'notices/add', element: <AddNotice /> },
    ],
  },
  {
    path: '/Student',
    element: (
      <ProtectRoute role="Student">
        <StudentDashboard />
      </ProtectRoute>
    ),
    children: [
      { index: true, element: <Navigate to="/Student/dashboard" /> },
      { path: 'dashboard', element: <StudentHomePage /> },
      { path: 'profile', element: <StudentProfile /> },
      { path: 'subjects', element: <StudentSubjects /> },
      { path: 'attendance', element: <ViewStdAttendance /> },
      { path: 'complain', element: <StudentComplain /> },
    ],
  },
  {
    path: '/Teacher',
    element: (
      <ProtectRoute role="Teacher">
        <TeacherDashboard />
      </ProtectRoute>
    ),
    children: [
      { index: true, element: <Navigate to="/Teacher/dashboard" /> },
      { path: 'dashboard', element: <TeacherHomePage /> },
      { path: 'profile', element: <TeacherProfile /> },
      { path: 'class', element: <TeacherClassDetails /> },
      { path: 'class/student/:id', element: <TeacherViewStudent /> },
      { path: 'class/student/attendance/:studentID/:subjectID', element: <StudentAttendance situation="Subject" /> },
      { path: 'class/student/marks/:studentID/:subjectID', element: <StudentExamMarks situation="Subject" /> },
      { path: 'complain', element: <TeacherComplain /> },
    ],
  },
  {
    path: '/logout',
    element: <Logout />,
  },
  {
    path: '*',
    element: <ErrorPage />,
  },
]);

export default router;