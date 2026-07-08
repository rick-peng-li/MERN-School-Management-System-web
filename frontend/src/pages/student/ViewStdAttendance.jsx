import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { Box, Typography, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';
import axios from '@/api/axios';
import { groupAttendanceBySubject, calculateSubjectAttendancePercentage } from '@/components/attendanceCalculator';

const ViewStdAttendance = () => {
  const [attendance, setAttendance] = useState([]);
  const [groupedAttendance, setGroupedAttendance] = useState({});

  const { currentUser } = useSelector((state) => state.user);

  useEffect(() => {
    const fetchAttendance = async () => {
      try {
        const res = await axios.get(`/StudentAttendance/${currentUser._id}`);
        setAttendance(res.data);
        setGroupedAttendance(groupAttendanceBySubject(res.data));
      } catch (err) {
        console.error('Error fetching attendance:', err);
      }
    };
    fetchAttendance();
  }, [currentUser._id]);

  return (
    <Box sx={{ mt: 2 }}>
      <Typography variant="h4" gutterBottom>
        Attendance
      </Typography>
      {Object.entries(groupedAttendance).map(([subjectName, data]) => (
        <Paper key={subjectName} sx={{ p: 3, mb: 2 }}>
          <Typography variant="h6">
            {subjectName} - {calculateSubjectAttendancePercentage(data.present, data.sessions)}%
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
                {data.allData.map((att, index) => (
                  <TableRow key={index}>
                    <TableCell>{att.date}</TableCell>
                    <TableCell>{att.status}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>
      ))}
    </Box>
  );
};

export default ViewStdAttendance;