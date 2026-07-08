import { useState, useEffect } from 'react';
import { Box, Button, TextField, Typography, Container, Card, CardContent } from '@mui/material';
import { useNavigate, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { registerUser } from '@/store/slices/userSlice';
import Popup from '@/components/Popup';

const AdminRegisterPage = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [schoolName, setSchoolName] = useState('');
  const [showPopup, setShowPopup] = useState(false);
  const [popupMessage, setPopupMessage] = useState('');

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { status, response, error } = useSelector((state) => state.user);

  useEffect(() => {
    dispatch(clearResponse());
  }, [dispatch]);

  useEffect(() => {
    if (status === 'success') {
      setPopupMessage('Registration successful! Please login.');
      setShowPopup(true);
      setTimeout(() => {
        navigate('/Adminlogin');
      }, 2000);
    } else if (status === 'error') {
      setPopupMessage('Registration failed. Please try again.');
      setShowPopup(true);
    }
  }, [status, response, error, navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(registerUser({ 
      fields: { name, email, password, schoolName }, 
      address: 'Admin' 
    }));
  };

  return (
    <Container maxWidth="sm">
      <Box sx={{ marginTop: 8 }}>
        <Card>
          <CardContent>
            <Typography variant="h5" gutterBottom>
              Admin Registration
            </Typography>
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
              <TextField
                label="School Name"
                value={schoolName}
                onChange={(e) => setSchoolName(e.target.value)}
                fullWidth
                margin="normal"
                required
              />
              <Button
                type="submit"
                variant="contained"
                fullWidth
                sx={{ marginTop: 2 }}
              >
                Register
              </Button>
            </form>
            <Typography variant="body1" sx={{ marginTop: 2 }}>
              Already registered?{' '}
              <Link to="/Adminlogin">Login here</Link>
            </Typography>
          </CardContent>
        </Card>
      </Box>
      <Popup message={popupMessage} showPopup={showPopup} setShowPopup={setShowPopup} />
    </Container>
  );
};

export default AdminRegisterPage;