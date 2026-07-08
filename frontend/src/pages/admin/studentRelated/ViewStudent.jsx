import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Box, Button, Typography, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';
import axios from '@/api/axios';
import { calculateOverallAttendancePercentage } from '@/components/attendanceCalculator';

const ViewStudent = () => {
  const { id } = useParams();
  const [student, setStudent] = useState(null);
  const [subjects, setSubjects] = useState([]);
  const [attendance, setAttendance] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [studentRes, subjectsRes, attendanceRes] = await Promise.all([
          axios.get(`/Student/${id}`),
          axios.get(`/StudentSubjects/${id}`),
          axios.get(`/StudentAttendance/${id}`),
        ]);
        setStudent(studentRes.data);
        setSubjects(subjectsRes.data);
        setAttendance(attendanceRes.data);
      } catch (err) {
        console.error('Error fetching student details:', err);
      }
    };
    fetchData();
  }, [id]);

  if (!student) {
    return <Typography>Loading...</Typography>;
  }

  const overallAttendance = calculateOverallAttendancePercentage(attendance);

  return (
    <Box sx={{ mt: 2 }}>
      <Typography variant="h4" gutterBottom>
        Student Details: {student.name}
      </Typography>
      <Button component={Link} to="/Admin/students" variant="contained" sx={{ mb: 2 }}>
        Back to Students
      </Button>

      <Paper sx={{ p: 3, mb: 2 }}>
        <Typography variant="h6">Student Information</Typography>
        <Typography>Name: {student.name}</Typography>
        <Typography>Email: {student.email}</Typography>
        <Typography>Roll No: {student.rollNo}</Typography>
        <Typography>Class: {student.sclass?.sclassName || 'Not assigned'}</Typography>
        <Typography>Overall Attendance: {overallAttendance.toFixed(2)}%</Typography>
      </Paper>

      <Paper sx={{ p: 3, mb: 2 }}>
        <Typography variant="h6" gutterBottom>
          Subjects
        </Typography>
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Subject Name</TableCell>
                <TableCell>Teacher</TableCell>
                <TableCell>Sessions</TableCell>
                <TableCell>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {subjects.map((subject) => (
                <TableRow key={subject._id}>
                  <TableCell>{subject.subName}</TableCell>
                  <TableCell>{subject.teacher?.name || 'Not assigned'}</TableCell>
                  <TableCell>{subject.sessions}</TableCell>
                  <TableCell>
                    <Button component={Link} to={`/Admin/students/attendance/${id}/${subject._id}`}>
                      Attendance
                    </Button>
                    <Button component={Link} to={`/Admin/students/marks/${id}/${subject._id}`}>
                      Marks
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" gutterBottom>
          Recent Attendance
        </Typography>
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Date</TableCell>
                <TableCell>Subject</TableCell>
                <TableCell>Status</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {attendance.slice(0, 10).map((att) => (
                <TableRow key={att._id}>
                  <TableCell>{att.date}</TableCell>
                  <TableCell>{att.subName?.subName}</TableCell>
                  <TableCell>{att.status}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
    </Box>
  );
};

export default ViewStudent;