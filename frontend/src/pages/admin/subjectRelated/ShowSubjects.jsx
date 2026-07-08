import { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Box, Button, Typography, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';
import { Link } from 'react-router-dom';
import axios from '@/api/axios';
import { RedButton } from '@/components/buttonStyles';

const ShowSubjects = () => {
  const [subjects, setSubjects] = useState([]);
  const { currentUser } = useSelector((state) => state.user);

  useEffect(() => {
    const fetchSubjects = async () => {
      if (!currentUser?._id) return;
      try {
        const res = await axios.get(`/AllSubjects/${currentUser._id}`);
        if (Array.isArray(res.data)) {
          setSubjects(res.data);
        } else {
          setSubjects([]);
        }
      } catch (err) {
        console.error('Error fetching subjects:', err);
      }
    };
    fetchSubjects();
  }, [currentUser?._id]);

  const handleDelete = async (id) => {
    try {
      await axios.delete(`/Subject/${id}`);
      setSubjects(subjects.filter(s => s._id !== id));
    } catch (err) {
      console.error('Error deleting subject:', err);
    }
  };

  return (
    <Box sx={{ mt: 2 }}>
      <Typography variant="h4" gutterBottom>
        Subjects
      </Typography>
      <Button component={Link} to="/Admin/subjects/add" variant="contained" sx={{ mb: 2 }}>
        Add Subject
      </Button>
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Subject Name</TableCell>
              <TableCell>Teacher</TableCell>
              <TableCell>Class</TableCell>
              <TableCell>Sessions</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {subjects.map((subject) => (
              <TableRow key={subject._id}>
                <TableCell>{subject.subName}</TableCell>
                <TableCell>{subject.teacher?.name || 'Not assigned'}</TableCell>
                <TableCell>{subject.sclass?.sclassName || 'Not assigned'}</TableCell>
                <TableCell>{subject.sessions}</TableCell>
                <TableCell>
                  <Button component={Link} to={`/Admin/subjects/${subject._id}`}>
                    View Details
                  </Button>
                  <RedButton onClick={() => handleDelete(subject._id)}>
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

export default ShowSubjects;