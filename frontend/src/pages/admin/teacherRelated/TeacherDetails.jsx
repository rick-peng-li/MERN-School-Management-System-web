import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Box, Button, Typography, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';
import axios from '@/api/axios';

const TeacherDetails = () => {
  const { id } = useParams();
  const [teacher, setTeacher] = useState(null);
  const [students, setStudents] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [teacherRes, studentsRes] = await Promise.all([
          axios.get(`/Teacher/${id}`),
          axios.get(`/TeacherStudents/${id}`),
        ]);
        setTeacher(teacherRes.data);
        setStudents(studentsRes.data);
      } catch (err) {
        console.error('Error fetching teacher details:', err);
      }
    };
    fetchData();
  }, [id]);

  if (!teacher) {
    return <Typography>Loading...</Typography>;
  }

  return (
    <Box sx={{ mt: 2 }}>
      <Typography variant="h4" gutterBottom>
        Teacher Details: {teacher.name}
      </Typography>
      <Button component={Link} to="/Admin/teachers" variant="contained" sx={{ mb: 2 }}>
        Back to Teachers
      </Button>

      <Paper sx={{ p: 3, mb: 2 }}>
        <Typography variant="h6">Teacher Information</Typography>
        <Typography>Name: {teacher.name}</Typography>
        <Typography>Email: {teacher.email}</Typography>
        <Typography>Class: {teacher.sclass?.sclassName || 'Not assigned'}</Typography>
        <Typography>Subject: {teacher.subject?.subName || 'Not assigned'}</Typography>
      </Paper>

      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" gutterBottom>
          Students
        </Typography>
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Name</TableCell>
                <TableCell>Email</TableCell>
                <TableCell>Roll No</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {students.map((student) => (
                <TableRow key={student._id}>
                  <TableCell>{student.name}</TableCell>
                  <TableCell>{student.email}</TableCell>
                  <TableCell>{student.rollNo}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
    </Box>
  );
};

export default TeacherDetails;