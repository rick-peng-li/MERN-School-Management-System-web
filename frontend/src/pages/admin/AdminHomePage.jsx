import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { Box, Grid, Paper, Typography } from '@mui/material';
import CountUpModule from 'react-countup';
const CountUp = CountUpModule.default;
import CustomBarChart from '@/components/CustomBarChart';
import CustomPieChart from '@/components/CustomPieChart';
import axios from '@/api/axios';

const AdminHomePage = () => {
  const [stats, setStats] = useState({
    students: 0,
    teachers: 0,
    classes: 0,
    subjects: 0,
  });

  const { currentUser } = useSelector((state) => state.user);

  useEffect(() => {
    if (!currentUser?._id) return;
    const fetchStats = async () => {
      try {
        const [studentsRes, teachersRes, classesRes, subjectsRes] = await Promise.all([
          axios.get(`/Students/${currentUser._id}`),
          axios.get(`/Teachers/${currentUser._id}`),
          axios.get(`/SclassList/${currentUser._id}`),
          axios.get(`/AllSubjects/${currentUser._id}`),
        ]);
        setStats({
          students: studentsRes.data.length,
          teachers: teachersRes.data.length,
          classes: classesRes.data.length,
          subjects: subjectsRes.data.length,
        });
      } catch (err) {
        console.error('Error fetching stats:', err);
      }
    };
    fetchStats();
  }, [currentUser?._id]);

  const chartData = [
    { name: 'Students', value: stats.students },
    { name: 'Teachers', value: stats.teachers },
    { name: 'Classes', value: stats.classes },
    { name: 'Subjects', value: stats.subjects },
  ];

  return (
    <Box sx={{ flexGrow: 1, mt: 2 }}>
      <Typography variant="h4" gutterBottom>
        Dashboard
      </Typography>
      <Grid container spacing={3}>
        <Grid xs={12} sm={6} md={3}>
          <Paper sx={{ p: 2, textAlign: 'center' }}>
            <Typography variant="h6">Total Students</Typography>
            <Typography variant="h4">
              <CountUp end={stats.students} duration={2} />
            </Typography>
          </Paper>
        </Grid>
        <Grid xs={12} sm={6} md={3}>
          <Paper sx={{ p: 2, textAlign: 'center' }}>
            <Typography variant="h6">Total Teachers</Typography>
            <Typography variant="h4">
              <CountUp end={stats.teachers} duration={2} />
            </Typography>
          </Paper>
        </Grid>
        <Grid xs={12} sm={6} md={3}>
          <Paper sx={{ p: 2, textAlign: 'center' }}>
            <Typography variant="h6">Total Classes</Typography>
            <Typography variant="h4">
              <CountUp end={stats.classes} duration={2} />
            </Typography>
          </Paper>
        </Grid>
        <Grid xs={12} sm={6} md={3}>
          <Paper sx={{ p: 2, textAlign: 'center' }}>
            <Typography variant="h6">Total Subjects</Typography>
            <Typography variant="h4">
              <CountUp end={stats.subjects} duration={2} />
            </Typography>
          </Paper>
        </Grid>
        <Grid xs={12} md={6}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6" gutterBottom>
              Overview
            </Typography>
            <CustomBarChart data={chartData} />
          </Paper>
        </Grid>
        <Grid xs={12} md={6}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6" gutterBottom>
              Distribution
            </Typography>
            <CustomPieChart data={chartData} />
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default AdminHomePage;