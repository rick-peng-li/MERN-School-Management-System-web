import { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Box, Button, Typography, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';
import { Link } from 'react-router-dom';
import { getNotices, deleteNotice } from '@/store/slices/noticeSlice';
import { RedButton } from '@/components/buttonStyles';

const ShowNotices = () => {
  const [notices, setNotices] = useState([]);
  const dispatch = useDispatch();
  const { currentUser } = useSelector((state) => state.user);
  const { notices: noticesData } = useSelector((state) => state.notice);

  useEffect(() => {
    if (currentUser?._id) {
      dispatch(getNotices(currentUser._id));
    }
  }, [dispatch, currentUser?._id]);

  useEffect(() => {
    if (Array.isArray(noticesData)) {
      setNotices(noticesData);
    } else {
      setNotices([]);
    }
  }, [noticesData]);

  const handleDelete = (id) => {
    dispatch(deleteNotice(id));
  };

  return (
    <Box sx={{ mt: 2 }}>
      <Typography variant="h4" gutterBottom>
        Notices
      </Typography>
      <Button component={Link} to="/Admin/notices/add" variant="contained" sx={{ mb: 2 }}>
        Add Notice
      </Button>
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Title</TableCell>
              <TableCell>Body</TableCell>
              <TableCell>Date</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {notices.map((notice) => (
              <TableRow key={notice._id}>
                <TableCell>{notice.title}</TableCell>
                <TableCell>{notice.body.substring(0, 50)}...</TableCell>
                <TableCell>{notice.date}</TableCell>
                <TableCell>
                  <RedButton onClick={() => handleDelete(notice._id)}>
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

export default ShowNotices;