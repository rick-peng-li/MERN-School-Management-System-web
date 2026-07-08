import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Box, Button, TextField, Typography, Paper } from '@mui/material';
import { updateUser, clearResponse } from '@/store/slices/userSlice';
import Popup from '@/components/Popup';

const TeacherProfile = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPopup, setShowPopup] = useState(false);
  const [popupMessage, setPopupMessage] = useState('');

  const dispatch = useDispatch();
  const { currentUser, status } = useSelector((state) => state.user);

  useEffect(() => {
    dispatch(clearResponse());
    if (currentUser) {
      setName(currentUser.name || '');
      setEmail(currentUser.email || '');
    }
  }, [currentUser, dispatch]);

  useEffect(() => {
    if (status === 'success') {
      setPopupMessage('Profile updated successfully!');
      setShowPopup(true);
    } else if (status === 'error') {
      setPopupMessage('Failed to update profile.');
      setShowPopup(true);
    }
  }, [status]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const fields = { name, email };
    if (password) fields.password = password;
    dispatch(updateUser({ 
      fields, 
      id: currentUser._id, 
      address: 'Teacher' 
    }));
  };

  return (
    <Box sx={{ mt: 2 }}>
      <Typography variant="h4" gutterBottom>
        Profile
      </Typography>
      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" gutterBottom>
          Teacher Information
        </Typography>
        <Typography>Class: {currentUser?.sclass?.sclassName}</Typography>
        <Typography>Subject: {currentUser?.subject?.subName}</Typography>
        <form onSubmit={handleSubmit}>
          <TextField
            label="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            fullWidth
            margin="normal"
            required
          />
          <TextField
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            fullWidth
            margin="normal"
            required
          />
          <TextField
            label="New Password (leave blank to keep current)"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            fullWidth
            margin="normal"
          />
          <Button type="submit" variant="contained" sx={{ mt: 2 }}>
            Update Profile
          </Button>
        </form>
      </Paper>
      <Popup message={popupMessage} showPopup={showPopup} setShowPopup={setShowPopup} />
    </Box>
  );
};

export default TeacherProfile;