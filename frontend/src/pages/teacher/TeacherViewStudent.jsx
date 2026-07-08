import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Box, Button, Typography, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';
import axios from '@/api/axios';

const TeacherViewStudent = () => {
  const { id } = useParams();
  const [student, setStudent] = useState(null);
  const [subjects, setSubjects] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [studentRes, subjectsRes] = await Promise.all([
          axios.get(`/Student/${id}`),
          axios.get(`/StudentSubjects/${id}`),
        ]);
        setStudent(studentRes.data);
        setSubjects(subjectsRes.data);
      } catch (err) {
        console.error('Error fetching student details:', err);
      }
    };
    fetchData();
  }, [id]);

  if (!student) {
    return <Typography>Loading...</Typography>;
  }

  return (
    <Box sx={{ mt: 2 }}>
      <Typography variant="h4" gutterBottom>
        Student Details: {student.name}
      </Typography>
      <Button component={Link} to="/Teacher/class" variant="contained" sx={{ mb: 2 }}>
        Back to Class
      </Button>

      <Paper sx={{ p: 3, mb: 2 }}>
        <Typography variant="h6">Student Information</Typography>
        <Typography>Name: {student.name}</Typography>
        <Typography>Email: {student.email}</Typography>
        <Typography>Roll No: {student.rollNo}</Typography>
      </Paper>

      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" gutterBottom>
          Subjects
        </Typography>
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Subject Name</TableCell>
                <TableCell>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {subjects.map((subject) => (
                <TableRow key={subject._id}>
                  <TableCell>{subject.subName}</TableCell>
                  <TableCell>
                    <Button component={Link} to={`/Teacher/class/student/attendance/${id}/${subject._id}`}>
                      Attendance
                    </Button>
                    <Button component={Link} to={`/Teacher/class/student/marks/${id}/${subject._id}`}>
                      Marks
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
    </Box>
  );
};

export default TeacherViewStudent;