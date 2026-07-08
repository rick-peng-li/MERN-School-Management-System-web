import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Box, Button, TextField, Typography, Paper, Select, MenuItem, InputLabel } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { registerUser, clearResponse } from '@/store/slices/userSlice';
import { getSclasses } from '@/store/slices/sclassSlice';
import Popup from '@/components/Popup';
import axios from '@/api/axios';

const AddTeacher = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [sclass, setSclass] = useState('');
  const [subject, setSubject] = useState('');
  const [showPopup, setShowPopup] = useState(false);
  const [popupMessage, setPopupMessage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { currentUser } = useSelector((state) => state.user);
  const { status } = useSelector((state) => state.user);
  const { sclasses } = useSelector((state) => state.sclass);
  const [subjects, setSubjects] = useState([]);

  useEffect(() => {
    dispatch(clearResponse());
    setIsSubmitted(false);
    if (currentUser?._id) {
      dispatch(getSclasses(currentUser._id));
    }
  }, [dispatch, currentUser?._id]);

  useEffect(() => {
    const fetchSubjects = async () => {
      if (sclass) {
        try {
          const res = await axios.get(`/Sclass/Subjects/${sclass}`);
          setSubjects(res.data);
        } catch (err) {
          console.error('Error fetching subjects:', err);
        }
      }
    };
    fetchSubjects();
  }, [sclass]);

  useEffect(() => {
    if (isSubmitted && status === 'success') {
      setPopupMessage('Teacher added successfully!');
      setShowPopup(true);
      setTimeout(() => {
        navigate('/Admin/teachers');
      }, 2000);
    } else if (isSubmitted && status === 'error') {
      setPopupMessage('Failed to add teacher.');
      setShowPopup(true);
    }
  }, [status, navigate, isSubmitted]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    dispatch(registerUser({ 
      fields: { name, email, password, sclass, subject }, 
      address: 'Teacher' 
    }));
  };

  return (
    <Box sx={{ mt: 2 }}>
      <Typography variant="h4" gutterBottom>
        Add Teacher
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
          <InputLabel>Subject</InputLabel>
          <Select
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            fullWidth
            margin="normal"
          >
            <MenuItem value="">None</MenuItem>
            {subjects.map((sub) => (
              <MenuItem key={sub._id} value={sub._id}>
                {sub.subName}
              </MenuItem>
            ))}
          </Select>
          <Button type="submit" variant="contained" sx={{ mt: 2 }}>
            Add Teacher
          </Button>
        </form>
      </Paper>
      <Popup message={popupMessage} showPopup={showPopup} setShowPopup={setShowPopup} />
    </Box>
  );
};

export default AddTeacher;