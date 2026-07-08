import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { Box, Typography, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';
import axios from '@/api/axios';

const SeeComplains = () => {
  const [complains, setComplains] = useState([]);
  const { currentUser } = useSelector((state) => state.user);

  useEffect(() => {
    const fetchComplains = async () => {
      if (!currentUser?._id) return;
      try {
        const res = await axios.get(`/ComplainList/${currentUser._id}`);
        if (Array.isArray(res.data)) {
          setComplains(res.data);
        } else {
          setComplains([]);
        }
      } catch (err) {
        console.error('Error fetching complains:', err);
      }
    };
    fetchComplains();
  }, [currentUser?._id]);

  return (
    <Box sx={{ mt: 2 }}>
      <Typography variant="h4" gutterBottom>
        Complains
      </Typography>
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Student Name</TableCell>
              <TableCell>Subject</TableCell>
              <TableCell>Message</TableCell>
              <TableCell>Date</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {complains.map((complain) => (
              <TableRow key={complain._id}>
                <TableCell>{complain.student?.name}</TableCell>
                <TableCell>{complain.subject?.subName || 'General'}</TableCell>
                <TableCell>{complain.message}</TableCell>
                <TableCell>{complain.date}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default SeeComplains;