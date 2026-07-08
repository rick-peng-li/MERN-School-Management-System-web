import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Box, Button, TextField, Typography, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Select, MenuItem, InputLabel } from '@mui/material';
import axios from '@/api/axios';
import Popup from '@/components/Popup';

const StudentAttendance = ({ situation }) => {
  const { studentID, subjectID } = useParams();
  const [attendance, setAttendance] = useState([]);
  const [date, setDate] = useState('');
  const [status, setStatus] = useState('Present');
  const [showPopup, setShowPopup] = useState(false);
  const [popupMessage, setPopupMessage] = useState('');

  useEffect(() => {
    const fetchAttendance = async () => {
      try {
        const res = await axios.get(`/SubjectAttendance/${subjectID}/${studentID}`);
        setAttendance(res.data);
      } catch (err) {
        console.error('Error fetching attendance:', err);
      }
    };
    fetchAttendance();
  }, [subjectID, studentID]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/AttendanceCreate', {
        student: studentID,
        subName: subjectID,
        date,
        status,
      });
      setPopupMessage('Attendance recorded successfully!');
      setShowPopup(true);
      setDate('');
      setTimeout(() => {
        window.location.reload();
      }, 2000);
    } catch (err) {
      setPopupMessage('Failed to record attendance.');
      setShowPopup(true);
    }
  };

  return (
    <Box sx={{ mt: 2 }}>
      <Typography variant="h4" gutterBottom>
        Attendance
      </Typography>
      <Button component={Link} to={`/Admin/students/${studentID}`} variant="contained" sx={{ mb: 2 }}>
        Back
      </Button>

      <Paper sx={{ p: 3, mb: 2 }}>
        <Typography variant="h6" gutterBottom>
          Record Attendance
        </Typography>
        <form onSubmit={handleSubmit}>
          <TextField
            label="Date"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            fullWidth
            margin="normal"
            required
          />
          <InputLabel>Status</InputLabel>
          <Select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            fullWidth
            margin="normal"
            required
          >
            <MenuItem value="Present">Present</MenuItem>
            <MenuItem value="Absent">Absent</MenuItem>
          </Select>
          <Button type="submit" variant="contained" sx={{ mt: 2 }}>
            Record
          </Button>
        </form>
      </Paper>

      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" gutterBottom>
          Attendance History
        </Typography>
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Date</TableCell>
                <TableCell>Status</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {attendance.map((att) => (
                <TableRow key={att._id}>
                  <TableCell>{att.date}</TableCell>
                  <TableCell>{att.status}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
      <Popup message={popupMessage} showPopup={showPopup} setShowPopup={setShowPopup} />
    </Box>
  );
};

export default StudentAttendance;