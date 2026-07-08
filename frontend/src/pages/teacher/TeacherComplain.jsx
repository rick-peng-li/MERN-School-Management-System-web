import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { Box, Button, TextField, Typography, Paper, Select, MenuItem, InputLabel } from '@mui/material';
import axios from '@/api/axios';
import Popup from '@/components/Popup';

const TeacherComplain = () => {
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [showPopup, setShowPopup] = useState(false);
  const [popupMessage, setPopupMessage] = useState('');
  const [subjects, setSubjects] = useState([]);

  const { currentUser } = useSelector((state) => state.user);

  useEffect(() => {
    const fetchSubjects = async () => {
      try {
        const res = await axios.get(`/TeacherSubjects/${currentUser._id}`);
        setSubjects(res.data);
      } catch (err) {
        console.error('Error fetching subjects:', err);
      }
    };
    fetchSubjects();
  }, [currentUser._id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/ComplainCreate', {
        teacher: currentUser._id,
        subject,
        message,
        school: currentUser.school,
      });
      setPopupMessage('Complain submitted successfully!');
      setShowPopup(true);
      setSubject('');
      setMessage('');
    } catch (err) {
      setPopupMessage('Failed to submit complain.');
      setShowPopup(true);
    }
  };

  return (
    <Box sx={{ mt: 2 }}>
      <Typography variant="h4" gutterBottom>
        Submit Complain
      </Typography>
      <Paper sx={{ p: 3 }}>
        <form onSubmit={handleSubmit}>
          <InputLabel>Subject</InputLabel>
          <Select
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            fullWidth
            margin="normal"
          >
            <MenuItem value="">General</MenuItem>
            {subjects.map((sub) => (
              <MenuItem key={sub._id} value={sub._id}>
                {sub.subName}
              </MenuItem>
            ))}
          </Select>
          <TextField
            label="Message"
            multiline
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            fullWidth
            margin="normal"
            required
          />
          <Button type="submit" variant="contained" sx={{ mt: 2 }}>
            Submit Complain
          </Button>
        </form>
      </Paper>
      <Popup message={popupMessage} showPopup={showPopup} setShowPopup={setShowPopup} />
    </Box>
  );
};

export default TeacherComplain;