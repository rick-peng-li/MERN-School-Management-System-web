import { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Box, Button, Typography, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';
import { Link } from 'react-router-dom';
import { getUsers, deleteUser } from '@/store/slices/userSlice';
import { RedButton } from '@/components/buttonStyles';

const ShowStudents = () => {
  const [students, setStudents] = useState([]);
  const dispatch = useDispatch();
  const { currentUser } = useSelector((state) => state.user);
  const { response } = useSelector((state) => state.user);

  useEffect(() => {
    if (currentUser?._id) {
      dispatch(getUsers({ id: currentUser._id, address: 'Student' }));
    }
  }, [dispatch, currentUser?._id]);

  useEffect(() => {
    if (response && Array.isArray(response)) {
      setStudents(response);
    } else if (response && response.message) {
      setStudents([]);
    }
  }, [response]);

  const handleDelete = (id) => {
    dispatch(deleteUser({ id, address: 'Student' }));
  };

  return (
    <Box sx={{ mt: 2 }}>
      <Typography variant="h4" gutterBottom>
        Students
      </Typography>
      <Button component={Link} to="/Admin/students/add" variant="contained" sx={{ mb: 2 }}>
        Add Student
      </Button>
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Name</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>Roll No</TableCell>
              <TableCell>Class</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {students.map((student) => (
              <TableRow key={student._id}>
                <TableCell>{student.name}</TableCell>
                <TableCell>{student.email}</TableCell>
                <TableCell>{student.rollNo}</TableCell>
                <TableCell>{student.sclass?.sclassName || 'Not assigned'}</TableCell>
                <TableCell>
                  <Button component={Link} to={`/Admin/students/${student._id}`}>
                    View Details
                  </Button>
                  <RedButton onClick={() => handleDelete(student._id)}>
                    Delete
                  </RedButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default ShowStudents;