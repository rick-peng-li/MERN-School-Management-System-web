import { useState, useEffect } from 'react';
import { Box, Button, TextField, Typography, Container, Card, CardContent } from '@mui/material';
import { useNavigate, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { loginUser, clearResponse } from '@/store/slices/userSlice';
import Popup from '@/components/Popup';

const LoginPage = ({ user }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rollNum, setRollNum] = useState('');
  const [studentName, setStudentName] = useState('');
  const [showPopup, setShowPopup] = useState(false);
  const [popupMessage, setPopupMessage] = useState('');
  
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { status, response, error } = useSelector((state) => state.user);

  useEffect(() => {
    if (status === 'success') {
      localStorage.setItem('user', JSON.stringify(response));
      localStorage.setItem('role', user);
      dispatch(clearResponse());
      setTimeout(() => {
        navigate(`/${user}/dashboard`);
      }, 100);
    } else if (status === 'error') {
      setPopupMessage('Login failed. Please check your credentials.');
      setShowPopup(true);
    }
  }, [status, response, error, user, navigate, dispatch]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (user === 'Student') {
      dispatch(loginUser({ 
        fields: { rollNum, studentName, password }, 
        address: user 
      }));
    } else {
      dispatch(loginUser({ 
        fields: { email, password }, 
        address: user 
      }));
    }
  };

  return (
    <Container maxWidth="sm">
      <Box sx={{ marginTop: 8 }}>
        <Card>
          <CardContent>
            <Typography variant="h5" gutterBottom>
              {user} Login
            </Typography>
            <form onSubmit={handleSubmit}>
              {user === 'Student' ? (
                <>
                  <TextField
                    label="Roll Number"
                    type="text"
                    value={rollNum}
                    onChange={(e) => setRollNum(e.target.value)}
                    fullWidth
                    margin="normal"
                    required
                  />
                  <TextField
                    label="Name"
                    type="text"
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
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
                </>
              ) : (
                <>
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
                </>
              )}
              <Button
                type="submit"
                variant="contained"
                fullWidth
                sx={{ marginTop: 2 }}
              >
                Login
              </Button>
            </form>
            {user === 'Admin' && (
              <Typography variant="body1" sx={{ marginTop: 2 }}>
                Not registered?{' '}
                <Link to="/Adminregister">Register here</Link>
              </Typography>
            )}
          </CardContent>
        </Card>
      </Box>
      <Popup message={popupMessage} showPopup={showPopup} setShowPopup={setShowPopup} />
    </Container>
  );
};

export default LoginPage;