import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Box, Button, Typography, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';
import axios from '@/api/axios';

const ClassDetails = () => {
  const { id } = useParams();
  const [classData, setClassData] = useState(null);
  const [students, setStudents] = useState([]);
  const [subjects, setSubjects] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [classRes, studentsRes, subjectsRes] = await Promise.all([
          axios.get(`/Sclass/${id}`),
          axios.get(`/Sclass/Students/${id}`),
          axios.get(`/Sclass/Subjects/${id}`),
        ]);
        setClassData(classRes.data);
        setStudents(studentsRes.data);
        setSubjects(subjectsRes.data);
      } catch (err) {
        console.error('Error fetching class details:', err);
      }
    };
    fetchData();
  }, [id]);

  if (!classData) {
    return <Typography>Loading...</Typography>;
  }

  return (
    <Box sx={{ mt: 2 }}>
      <Typography variant="h4" gutterBottom>
        Class Details: {classData.sclassName}
      </Typography>
      <Button component={Link} to="/Admin/classes" variant="contained" sx={{ mb: 2 }}>
        Back to Classes
      </Button>
      
      <Paper sx={{ p: 3, mb: 2 }}>
        <Typography variant="h6">Class Information</Typography>
        <Typography>Class Name: {classData.sclassName}</Typography>
        <Typography>Students Count: {students.length}</Typography>
        <Typography>Subjects Count: {subjects.length}</Typography>
      </Paper>

      <Paper sx={{ p: 3, mb: 2 }}>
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
                <TableCell>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {students.map((student) => (
                <TableRow key={student._id}>
                  <TableCell>{student.name}</TableCell>
                  <TableCell>{student.email}</TableCell>
                  <TableCell>{student.rollNo}</TableCell>
                  <TableCell>
                    <Button component={Link} to={`/Admin/students/${student._id}`}>
                      View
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
                    <Button component={Link} to={`/Admin/subjects/${subject._id}`}>
                      View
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

export default ClassDetails;