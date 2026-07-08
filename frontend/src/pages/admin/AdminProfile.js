import React, { useState } from 'react';
import { KeyboardArrowDown, KeyboardArrowUp } from '@mui/icons-material';
import { useDispatch, useSelector } from 'react-redux';
import { deleteUser, updateUser } from '../../redux/userRelated/userHandle';
import { useNavigate } from 'react-router-dom';
import { authLogout } from '../../redux/userRelated/userSlice';
import { Button, Collapse, TextField, Container, Paper, Typography, Box } from '@mui/material';

const AdminProfile = () => {
    const [showTab, setShowTab] = useState(false);
    const buttonText = showTab ? 'Cancel' : 'Edit profile';

    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { currentUser, response, error } = useSelector((state) => state.user);

    if (response) { console.log(response); }
    else if (error) { console.log(error); }

    const [name, setName] = useState(currentUser.name);
    const [email, setEmail] = useState(currentUser.email);
    const [password, setPassword] = useState("");
    const [schoolName, setSchoolName] = useState(currentUser.schoolName);

    const fields = password === "" ? { name, email, schoolName } : { name, email, password, schoolName };

    const submitHandler = (event) => {
        event.preventDefault();
        dispatch(updateUser(fields, currentUser._id, "Admin"));
        setShowTab(false);
        setPassword("");
    };

    const deleteHandler = () => {
        try {
            dispatch(deleteUser(currentUser._id, "Admin"));
            dispatch(authLogout());
            navigate('/');
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <Container maxWidth="md">
            <Paper elevation={3} sx={{ padding: 3, marginTop: 3 }}>
                <Typography variant="h5" component="h2" gutterBottom>
                    Admin Profile
                </Typography>
                <Box sx={{ marginBottom: 2 }}>
                    <Typography variant="subtitle1">Name: {currentUser.name}</Typography>
                    <Typography variant="subtitle1">Email: {currentUser.email}</Typography>
                    <Typography variant="subtitle1">School: {currentUser.schoolName}</Typography>
                </Box>
                <Button
                    variant="contained"
                    onClick={() => setShowTab(!showTab)}
                    sx={{ marginRight: 2 }}
                >
                    {showTab ? <KeyboardArrowUp /> : <KeyboardArrowDown />}
                    {buttonText}
                </Button>
                <Button variant="contained" color="error" onClick={deleteHandler}>
                    Delete Account
                </Button>
                <Collapse in={showTab} timeout="auto" unmountOnExit>
                    <Box sx={{ marginTop: 3 }}>
                        <Typography variant="h6" gutterBottom>
                            Edit Details
                        </Typography>
                        <form onSubmit={submitHandler}>
                            <TextField
                                fullWidth
                                label="Name"
                                value={name}
                                onChange={(event) => setName(event.target.value)}
                                margin="normal"
                                required
                            />
                            <TextField
                                fullWidth
                                label="School Name"
                                value={schoolName}
                                onChange={(event) => setSchoolName(event.target.value)}
                                margin="normal"
                                required
                            />
                            <TextField
                                fullWidth
                                label="Email"
                                type="email"
                                value={email}
                                onChange={(event) => setEmail(event.target.value)}
                                margin="normal"
                                required
                            />
                            <TextField
                                fullWidth
                                label="Password (leave empty to keep current)"
                                type="password"
                                value={password}
                                onChange={(event) => setPassword(event.target.value)}
                                margin="normal"
                            />
                            <Button
                                type="submit"
                                variant="contained"
                                sx={{ marginTop: 2 }}
                            >
                                Update
                            </Button>
                        </form>
                    </Box>
                </Collapse>
            </Paper>
        </Container>
    );
};

export default AdminProfile;