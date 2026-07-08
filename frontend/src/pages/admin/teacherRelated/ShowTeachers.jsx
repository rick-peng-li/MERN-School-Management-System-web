import { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Box, Button, Typography, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';
import { Link } from 'react-router-dom';
import { getUsers, deleteUser } from '@/store/slices/userSlice';
import { RedButton } from '@/components/buttonStyles';

const ShowTeachers = () => {
  const [teachers, setTeachers] = useState([]);
  const dispatch = useDispatch();
  const { currentUser } = useSelector((state) => state.user);
  const { response } = useSelector((state) => state.user);

  useEffect(() => {
    if (currentUser?._id) {
      dispatch(getUsers({ id: currentUser._id, address: 'Teacher' }));
    }
  }, [dispatch, currentUser?._id]);

  useEffect(() => {
    if (response && Array.isArray(response)) {
      setTeachers(response);
    } else if (response && response.message) {
      setTeachers([]);
    }
  }, [response]);

  const handleDelete = (id) => {
    dispatch(deleteUser({ id, address: 'Teacher' }));
  };

  return (
    <Box sx={{ mt: 2 }}>
      <Typography variant="h4" gutterBottom>
        Teachers
      </Typography>
      <Button component={Link} to="/Admin/teachers/add" variant="contained" sx={{ mb: 2 }}>
        Add Teacher
      </Button>
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Name</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>Class</TableCell>
              <TableCell>Subject</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {teachers.map((teacher) => (
              <TableRow key={teacher._id}>
                <TableCell>{teacher.name}</TableCell>
                <TableCell>{teacher.email}</TableCell>
                <TableCell>{teacher.sclass?.sclassName || 'Not assigned'}</TableCell>
                <TableCell>{teacher.subject?.subName || 'Not assigned'}</TableCell>
                <TableCell>
                  <Button component={Link} to={`/Admin/teachers/${teacher._id}`}>
                    View Details
                  </Button>
                  <RedButton onClick={() => handleDelete(teacher._id)}>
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

export default ShowTeachers;