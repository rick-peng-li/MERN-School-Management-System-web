import { Button, Box, Typography, Container, Card, CardContent } from '@mui/material';
import { Link } from 'react-router-dom';
import { School, MenuBook, Group, Settings } from '@mui/icons-material';

const Homepage = () => {
  return (
    <Container maxWidth="lg">
      <Box sx={{ marginTop: 8, textAlign: 'center' }}>
        <Typography variant="h3" gutterBottom>
          School Management System
        </Typography>
        <Typography variant="subtitle1" gutterBottom>
          A comprehensive solution for managing school operations
        </Typography>
        <Box sx={{ marginTop: 6, display: 'flex', justifyContent: 'center', gap: 4 }}>
          <Card sx={{ minWidth: 275 }}>
            <CardContent>
              <School sx={{ fontSize: 40, color: '#1976d2' }} />
              <Typography variant="h6" gutterBottom>
                Student Management
              </Typography>
              <Typography variant="body2">
                Manage student records, attendance, and academic performance.
              </Typography>
            </CardContent>
          </Card>
          <Card sx={{ minWidth: 275 }}>
            <CardContent>
              <Group sx={{ fontSize: 40, color: '#4caf50' }} />
              <Typography variant="h6" gutterBottom>
                Teacher Management
              </Typography>
              <Typography variant="body2">
                Manage teacher profiles, assignments, and subject allocation.
              </Typography>
            </CardContent>
          </Card>
          <Card sx={{ minWidth: 275 }}>
            <CardContent>
              <MenuBook sx={{ fontSize: 40, color: '#ff9800' }} />
              <Typography variant="h6" gutterBottom>
                Subject Management
              </Typography>
              <Typography variant="body2">
                Organize subjects, classes, and academic curriculum.
              </Typography>
            </CardContent>
          </Card>
          <Card sx={{ minWidth: 275 }}>
            <CardContent>
              <Settings sx={{ fontSize: 40, color: '#9c27b0' }} />
              <Typography variant="h6" gutterBottom>
                Admin Control
              </Typography>
              <Typography variant="body2">
                Full administrative control over school operations.
              </Typography>
            </CardContent>
          </Card>
        </Box>
        <Box sx={{ marginTop: 8 }}>
          <Button component={Link} to="/choose" variant="contained" size="large">
            Get Started
          </Button>
        </Box>
      </Box>
    </Container>
  );
};

export default Homepage;