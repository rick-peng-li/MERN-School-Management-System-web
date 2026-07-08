import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Box, Button, TextField, Typography, Paper } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { createNotice, clearResponse } from '@/store/slices/noticeSlice';
import Popup from '@/components/Popup';

const AddNotice = () => {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [showPopup, setShowPopup] = useState(false);
  const [popupMessage, setPopupMessage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { currentUser } = useSelector((state) => state.user);
  const { status } = useSelector((state) => state.notice);

  useEffect(() => {
    dispatch(clearResponse());
    setIsSubmitted(false);
  }, [dispatch]);

  useEffect(() => {
    if (isSubmitted && status === 'success') {
      setPopupMessage('Notice created successfully!');
      setShowPopup(true);
      setTimeout(() => {
        navigate('/Admin/notices');
      }, 2000);
    } else if (isSubmitted && status === 'error') {
      setPopupMessage('Failed to create notice.');
      setShowPopup(true);
    }
  }, [status, navigate, isSubmitted]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    dispatch(createNotice({ title, body, adminID: currentUser._id }));
  };

  return (
    <Box sx={{ mt: 2 }}>
      <Typography variant="h4" gutterBottom>
        Add Notice
      </Typography>
      <Paper sx={{ p: 3 }}>
        <form onSubmit={handleSubmit}>
          <TextField
            label="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            fullWidth
            margin="normal"
            required
          />
          <TextField
            label="Body"
            multiline
            rows={4}
            value={body}
            onChange={(e) => setBody(e.target.value)}
            fullWidth
            margin="normal"
            required
          />
          <Button type="submit" variant="contained" sx={{ mt: 2 }}>
            Create Notice
          </Button>
        </form>
      </Paper>
      <Popup message={popupMessage} showPopup={showPopup} setShowPopup={setShowPopup} />
    </Box>
  );
};

export default AddNotice;