import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { Box, Grid, Paper, Typography } from '@mui/material';
import CountUpModule from 'react-countup';
const CountUp = CountUpModule.default;
import axios from '@/api/axios';
import { calculateOverallAttendancePercentage } from '@/components/attendanceCalculator';
import SeeNotice from '@/components/SeeNotice';
import { getNotices } from '@/store/slices/noticeSlice';

const StudentHomePage = () => {
  const [stats, setStats] = useState({
    subjects: 0,
    attendance: 0,
  });
  const [notices, setNotices] = useState([]);

  const { currentUser } = useSelector((state) => state.user);

  useEffect(() => {
    const fetchStats = async () => {
      if (!currentUser?._id) return;
      try {
        const [subjectsRes, attendanceRes] = await Promise.all([
          axios.get(`/StudentSubjects/${currentUser._id}`),
          axios.get(`/StudentAttendance/${currentUser._id}`),
        ]);
        const overallAttendance = calculateOverallAttendancePercentage(attendanceRes.data);
        setStats({
          subjects: subjectsRes.data.length,
          attendance: overallAttendance,
        });
      } catch (err) {
        console.error('Error fetching stats:', err);
      }
    };
    fetchStats();
  }, [currentUser?._id]);

  useEffect(() => {
    const fetchNotices = async () => {
      if (!currentUser?.school) return;
      try {
        const res = await axios.get(`/NoticeList/${currentUser.school}`);
        if (Array.isArray(res.data)) {
          setNotices(res.data);
        } else {
          setNotices([]);
        }
      } catch (err) {
        console.error('Error fetching notices:', err);
      }
    };
    fetchNotices();
  }, [currentUser?.school]);

  return (
    <Box sx={{ flexGrow: 1, mt: 2 }}>
      <Typography variant="h4" gutterBottom>
        Dashboard
      </Typography>
      <Grid container spacing={3}>
        <Grid xs={12} sm={6}>
          <Paper sx={{ p: 2, textAlign: 'center' }}>
            <Typography variant="h6">Total Subjects</Typography>
            <Typography variant="h4">
              <CountUp end={stats.subjects} duration={2} />
            </Typography>
          </Paper>
        </Grid>
        <Grid xs={12} sm={6}>
          <Paper sx={{ p: 2, textAlign: 'center' }}>
            <Typography variant="h6">Overall Attendance</Typography>
            <Typography variant="h4">
              {stats.attendance.toFixed(2)}%
            </Typography>
          </Paper>
        </Grid>
        <Grid xs={12}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6" gutterBottom>
              Notices
            </Typography>
            {notices.map((notice) => (
              <SeeNotice key={notice._id} title={notice.title} body={notice.body} />
            ))}
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default StudentHomePage;