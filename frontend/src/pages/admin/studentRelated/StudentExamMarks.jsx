import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Box, Button, TextField, Typography, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';
import axios from '@/api/axios';
import Popup from '@/components/Popup';

const StudentExamMarks = ({ situation }) => {
  const { studentID, subjectID } = useParams();
  const [marks, setMarks] = useState([]);
  const [examName, setExamName] = useState('');
  const [mark, setMark] = useState('');
  const [totalMark, setTotalMark] = useState('');
  const [showPopup, setShowPopup] = useState(false);
  const [popupMessage, setPopupMessage] = useState('');

  useEffect(() => {
    const fetchMarks = async () => {
      try {
        const res = await axios.get(`/SubjectMarks/${subjectID}/${studentID}`);
        setMarks(res.data);
      } catch (err) {
        console.error('Error fetching marks:', err);
      }
    };
    fetchMarks();
  }, [subjectID, studentID]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/MarkCreate', {
        student: studentID,
        subName: subjectID,
        examName,
        mark,
        totalMark,
      });
      setPopupMessage('Marks recorded successfully!');
      setShowPopup(true);
      setExamName('');
      setMark('');
      setTotalMark('');
      setTimeout(() => {
        window.location.reload();
      }, 2000);
    } catch (err) {
      setPopupMessage('Failed to record marks.');
      setShowPopup(true);
    }
  };

  return (
    <Box sx={{ mt: 2 }}>
      <Typography variant="h4" gutterBottom>
        Exam Marks
      </Typography>
      <Button component={Link} to={`/Admin/students/${studentID}`} variant="contained" sx={{ mb: 2 }}>
        Back
      </Button>

      <Paper sx={{ p: 3, mb: 2 }}>
        <Typography variant="h6" gutterBottom>
          Record Marks
        </Typography>
        <form onSubmit={handleSubmit}>
          <TextField
            label="Exam Name"
            value={examName}
            onChange={(e) => setExamName(e.target.value)}
            fullWidth
            margin="normal"
            required
          />
          <TextField
            label="Marks Obtained"
            type="number"
            value={mark}
            onChange={(e) => setMark(e.target.value)}
            fullWidth
            margin="normal"
            required
          />
          <TextField
            label="Total Marks"
            type="number"
            value={totalMark}
            onChange={(e) => setTotalMark(e.target.value)}
            fullWidth
            margin="normal"
            required
          />
          <Button type="submit" variant="contained" sx={{ mt: 2 }}>
            Record
          </Button>
        </form>
      </Paper>

      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" gutterBottom>
          Marks History
        </Typography>
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Exam Name</TableCell>
                <TableCell>Marks Obtained</TableCell>
                <TableCell>Total Marks</TableCell>
                <TableCell>Percentage</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {marks.map((m) => (
                <TableRow key={m._id}>
                  <TableCell>{m.examName}</TableCell>
                  <TableCell>{m.mark}</TableCell>
                  <TableCell>{m.totalMark}</TableCell>
                  <TableCell>{((m.mark / m.totalMark) * 100).toFixed(2)}%</TableCell>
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

export default StudentExamMarks;