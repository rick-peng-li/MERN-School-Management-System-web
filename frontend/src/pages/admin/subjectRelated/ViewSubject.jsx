import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Box, Button, Typography, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';
import axios from '@/api/axios';

const ViewSubject = () => {
  const { id } = useParams();
  const [subject, setSubject] = useState(null);
  const [students, setStudents] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [subjectRes, studentsRes] = await Promise.all([
          axios.get(`/Subject/${id}`),
          axios.get(`/SubjectStudents/${id}`),
        ]);
        setSubject(subjectRes.data);
        setStudents(studentsRes.data);
      } catch (err) {
        console.error('Error fetching subject details:', err);
      }
    };
    fetchData();
  }, [id]);

  if (!subject) {
    return <Typography>Loading...</Typography>;
  }

  return (
    <Box sx={{ mt: 2 }}>
      <Typography variant="h4" gutterBottom>
        Subject Details: {subject.subName}
      </Typography>
      <Button component={Link} to="/Admin/subjects" variant="contained" sx={{ mb: 2 }}>
        Back to Subjects
      </Button>

      <Paper sx={{ p: 3, mb: 2 }}>
        <Typography variant="h6">Subject Information</Typography>
        <Typography>Subject Name: {subject.subName}</Typography>
        <Typography>Teacher: {subject.teacher?.name || 'Not assigned'}</Typography>
        <Typography>Class: {subject.sclass?.sclassName || 'Not assigned'}</Typography>
        <Typography>Sessions: {subject.sessions}</Typography>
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

export default ViewSubject;