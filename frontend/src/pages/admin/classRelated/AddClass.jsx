import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Box, Button, TextField, Typography, Paper } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { createSclass, clearResponse } from '@/store/slices/sclassSlice';
import Popup from '@/components/Popup';

const AddClass = () => {
  const [sclassName, setSclassName] = useState('');
  const [showPopup, setShowPopup] = useState(false);
  const [popupMessage, setPopupMessage] = useState('');

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { currentUser } = useSelector((state) => state.user);
  const { status } = useSelector((state) => state.sclass);

  useEffect(() => {
    dispatch(clearResponse());
  }, [dispatch]);

  useEffect(() => {
    if (status === 'success') {
      setPopupMessage('Class created successfully!');
      setShowPopup(true);
      setTimeout(() => {
        navigate('/Admin/classes');
      }, 2000);
    } else if (status === 'error') {
      setPopupMessage('Failed to create class.');
      setShowPopup(true);
    }
  }, [status, navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(createSclass({ sclassName, adminID: currentUser._id }));
  };

  return (
    <Box sx={{ mt: 2 }}>
      <Typography variant="h4" gutterBottom>
        Add Class
      </Typography>
      <Paper sx={{ p: 3 }}>
        <form onSubmit={handleSubmit}>
          <TextField
            label="Class Name"
            value={sclassName}
            onChange={(e) => setSclassName(e.target.value)}
            fullWidth
            margin="normal"
            required
          />
          <Button type="submit" variant="contained" sx={{ mt: 2 }}>
            Create Class
          </Button>
        </form>
      </Paper>
      <Popup message={popupMessage} showPopup={showPopup} setShowPopup={setShowPopup} />
    </Box>
  );
};

export default AddClass;