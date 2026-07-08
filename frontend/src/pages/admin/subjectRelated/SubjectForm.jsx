import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { Box, Button, TextField, Typography, Paper, Select, MenuItem, InputLabel } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import axios from '@/api/axios';
import Popup from '@/components/Popup';

const SubjectForm = () => {
  const [subName, setSubName] = useState('');
  const [sclass, setSclass] = useState('');
  const [teacher, setTeacher] = useState('');
  const [sessions, setSessions] = useState('');
  const [showPopup, setShowPopup] = useState(false);
  const [popupMessage, setPopupMessage] = useState('');

  const navigate = useNavigate();
  const { currentUser } = useSelector((state) => state.user);
  const [classes, setClasses] = useState([]);
  const [teachers, setTeachers] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [classesRes, teachersRes] = await Promise.all([
          axios.get(`/SclassList/${currentUser._id}`),
          axios.get(`/Teachers/${currentUser._id}`),
        ]);
        setClasses(classesRes.data);
        setTeachers(teachersRes.data);
      } catch (err) {
        console.error('Error fetching data:', err);
      }
    };
    fetchData();
  }, [currentUser._id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/SubjectCreate', {
        subName,
        sclass,
        teacher,
        sessions,
        adminID: currentUser._id,
      });
      setPopupMessage('Subject created successfully!');
      setShowPopup(true);
      setTimeout(() => {
        navigate('/Admin/subjects');
      }, 2000);
    } catch (err) {
      setPopupMessage('Failed to create subject.');
      setShowPopup(true);
    }
  };

  return (
    <Box sx={{ mt: 2 }}>
      <Typography variant="h4" gutterBottom>
        Add Subject
      </Typography>
      <Paper sx={{ p: 3 }}>
        <form onSubmit={handleSubmit}>
          <TextField
            label="Subject Name"
            value={subName}
            onChange={(e) => setSubName(e.target.value)}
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
            {classes.map((cls) => (
              <MenuItem key={cls._id} value={cls._id}>
                {cls.sclassName}
              </MenuItem>
            ))}
          </Select>
          <InputLabel>Teacher</InputLabel>
          <Select
            value={teacher}
            onChange={(e) => setTeacher(e.target.value)}
            fullWidth
            margin="normal"
          >
            <MenuItem value="">None</MenuItem>
            {teachers.map((t) => (
              <MenuItem key={t._id} value={t._id}>
                {t.name}
              </MenuItem>
            ))}
          </Select>
          <TextField
            label="Sessions"
            type="number"
            value={sessions}
            onChange={(e) => setSessions(e.target.value)}
            fullWidth
            margin="normal"
            required
          />
          <Button type="submit" variant="contained" sx={{ mt: 2 }}>
            Create Subject
          </Button>
        </form>
      </Paper>
      <Popup message={popupMessage} showPopup={showPopup} setShowPopup={setShowPopup} />
    </Box>
  );
};

export default SubjectForm;