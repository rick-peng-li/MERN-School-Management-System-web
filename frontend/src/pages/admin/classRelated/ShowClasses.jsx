import { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Box, Button, Typography, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';
import { Link } from 'react-router-dom';
import { getSclasses, deleteSclass } from '@/store/slices/sclassSlice';
import { RedButton } from '@/components/buttonStyles';

const ShowClasses = () => {
  const [classes, setClasses] = useState([]);
  const dispatch = useDispatch();
  const { currentUser } = useSelector((state) => state.user);
  const { sclasses } = useSelector((state) => state.sclass);

  useEffect(() => {
    if (currentUser?._id) {
      dispatch(getSclasses(currentUser._id));
    }
  }, [dispatch, currentUser?._id]);

  useEffect(() => {
    if (sclasses && Array.isArray(sclasses)) {
      setClasses(sclasses);
    } else if (sclasses && sclasses.message) {
      setClasses([]);
    }
  }, [sclasses]);

  const handleDelete = (id) => {
    dispatch(deleteSclass(id));
  };

  return (
    <Box sx={{ mt: 2 }}>
      <Typography variant="h4" gutterBottom>
        Classes
      </Typography>
      <Button component={Link} to="/Admin/classes/add" variant="contained" sx={{ mb: 2 }}>
        Add Class
      </Button>
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Class Name</TableCell>
              <TableCell>Students Count</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {classes.map((cls) => (
              <TableRow key={cls._id}>
                <TableCell>{cls.sclassName}</TableCell>
                <TableCell>{cls.students?.length || 0}</TableCell>
                <TableCell>
                  <Button component={Link} to={`/Admin/classes/${cls._id}`}>
                    View Details
                  </Button>
                  <RedButton onClick={() => handleDelete(cls._id)}>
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

export default ShowClasses;