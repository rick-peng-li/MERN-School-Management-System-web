import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Box, Button, TextField, Typography, Paper } from '@mui/material';
import { updateUser, clearResponse } from '@/store/slices/userSlice';
import Popup from '@/components/Popup';

const AdminProfile = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [schoolName, setSchoolName] = useState('');
  const [showPopup, setShowPopup] = useState(false);
  const [popupMessage, setPopupMessage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const dispatch = useDispatch();
  const { currentUser, status } = useSelector((state) => state.user);

  useEffect(() => {
    dispatch(clearResponse());
    setIsSubmitted(false);
    if (currentUser) {
      setName(currentUser.name || '');
      setEmail(currentUser.email || '');
      setSchoolName(currentUser.schoolName || '');
    }
  }, [currentUser, dispatch]);

  useEffect(() => {
    if (isSubmitted && status === 'success') {
      setPopupMessage('Profile updated successfully!');
      setShowPopup(true);
    } else if (isSubmitted && status === 'error') {
      setPopupMessage('Failed to update profile.');
      setShowPopup(true);
    }
  }, [status, isSubmitted]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    const fields = { name, email };
    if (password) fields.password = password;
    if (schoolName) fields.schoolName = schoolName;
    dispatch(updateUser({ 
      fields, 
      id: currentUser._id, 
      address: 'Admin' 
    }));
  };

  return (
    <Box sx={{ mt: 2 }}>
      <Typography variant="h4" gutterBottom>
        Profile
      </Typography>
      <Paper sx={{ p: 3 }}>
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
            label="School Name"
            value={schoolName}
            onChange={(e) => setSchoolName(e.target.value)}
            fullWidth
            margin="normal"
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

export default AdminProfile;