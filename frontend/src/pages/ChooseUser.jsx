import { Button, Box, Typography, Container, Card, CardContent } from '@mui/material';
import { Link } from 'react-router-dom';
import { Person, School, MenuBook } from '@mui/icons-material';

const ChooseUser = ({ visitor }) => {
  return (
    <Container maxWidth="lg">
      <Box sx={{ marginTop: 8, textAlign: 'center' }}>
        <Typography variant="h4" gutterBottom>
          Welcome to School Management System
        </Typography>
        <Typography variant="subtitle1" gutterBottom>
          {visitor === "guest" ? "As a Guest" : "Sign In"}
        </Typography>
        <Box sx={{ marginTop: 6, display: 'flex', justifyContent: 'center', gap: 4 }}>
          <Card sx={{ minWidth: 275 }}>
            <CardContent>
              <Person sx={{ fontSize: 40, color: '#1976d2' }} />
              <Typography variant="h6" gutterBottom>
                Admin
              </Typography>
              <Typography variant="body2">
                Full access to manage the school system
              </Typography>
              <Box sx={{ marginTop: 2 }}>
                <Button component={Link} to="/Adminlogin" variant="contained">
                  Login as Admin
                </Button>
              </Box>
            </CardContent>
          </Card>
          <Card sx={{ minWidth: 275 }}>
            <CardContent>
              <School sx={{ fontSize: 40, color: '#4caf50' }} />
              <Typography variant="h6" gutterBottom>
                Student
              </Typography>
              <Typography variant="body2">
                Access your academic records and information
              </Typography>
              <Box sx={{ marginTop: 2 }}>
                <Button component={Link} to="/Studentlogin" variant="contained">
                  Login as Student
                </Button>
              </Box>
            </CardContent>
          </Card>
          <Card sx={{ minWidth: 275 }}>
            <CardContent>
              <MenuBook sx={{ fontSize: 40, color: '#ff9800' }} />
              <Typography variant="h6" gutterBottom>
                Teacher
              </Typography>
              <Typography variant="body2">
                Manage your classes and student records
              </Typography>
              <Box sx={{ marginTop: 2 }}>
                <Button component={Link} to="/Teacherlogin" variant="contained">
                  Login as Teacher
                </Button>
              </Box>
            </CardContent>
          </Card>
        </Box>
        {visitor !== "guest" && (
          <Box sx={{ marginTop: 4 }}>
            <Typography variant="body1">
              New Admin?{' '}
              <Button component={Link} to="/Adminregister">
                Register here
              </Button>
            </Typography>
          </Box>
        )}
      </Box>
    </Container>
  );
};

export default ChooseUser;