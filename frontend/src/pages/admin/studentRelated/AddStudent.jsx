import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Box, Button, TextField, Typography, Paper, Select, MenuItem, InputLabel } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { registerUser, clearResponse } from '@/store/slices/userSlice';
import { getSclasses } from '@/store/slices/sclassSlice';
import Popup from '@/components/Popup';

const AddStudent = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rollNo, setRollNo] = useState('');
  const [sclass, setSclass] = useState('');
  const [showPopup, setShowPopup] = useState(false);
  const [popupMessage, setPopupMessage] = useState('');

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { currentUser } = useSelector((state) => state.user);
  const { status } = useSelector((state) => state.user);
  const { sclasses } = useSelector((state) => state.sclass);

  useEffect(() => {
    dispatch(clearResponse());
    if (currentUser?._id) {
      dispatch(getSclasses(currentUser._id));
    }
  }, [dispatch, currentUser?._id]);

  useEffect(() => {
    if (status === 'success') {
      setPopupMessage('Student added successfully!');
      setShowPopup(true);
      setTimeout(() => {
        navigate('/Admin/students');
      }, 2000);
    } else if (status === 'error') {
      setPopupMessage('Failed to add student.');
      setShowPopup(true);
    }
  }, [status, navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(registerUser({ 
      fields: { name, email, password, rollNo, sclass }, 
      address: 'Student' 
    }));
  };

  return (
    <Box sx={{ mt: 2 }}>
      <Typography variant="h4" gutterBottom>
        Add Student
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
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            fullWidth
            margin="normal"
            required
          />
          <TextField
            label="Roll No"
            value={rollNo}
            onChange={(e) => setRollNo(e.target.value)}
            fullWidth
            margin="normal"
            required
          />
          <InputLabel>Class</InputLabel>
          <Select
            value={sclass}
            onChange={(e) => setSclass(e.target.value)}
            fullWidth
            margin="normal"
            required
          >
            {sclasses.map((cls) => (
              <MenuItem key={cls._id} value={cls._id}>
                {cls.sclassName}
              </MenuItem>
            ))}
          </Select>
          <Button type="submit" variant="contained" sx={{ mt: 2 }}>
            Add Student
          </Button>
        </form>
      </Paper>
      <Popup message={popupMessage} showPopup={showPopup} setShowPopup={setShowPopup} />
    </Box>
  );
};

export default AddStudent;