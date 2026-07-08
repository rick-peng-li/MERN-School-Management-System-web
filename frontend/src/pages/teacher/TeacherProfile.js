import React, { useState } from 'react';
import styled from 'styled-components';
import { Card, CardContent, Typography, Button, Collapse, TextField, Container, Paper, Box, Avatar } from '@mui/material';
import { useSelector, useDispatch } from 'react-redux';
import { updateUser } from '../../redux/userRelated/userHandle';
import { KeyboardArrowDown, KeyboardArrowUp } from '@mui/icons-material';

const TeacherProfile = () => {
  const dispatch = useDispatch();
  const { currentUser, response, error } = useSelector((state) => state.user);
  const [showTab, setShowTab] = useState(false);
  const buttonText = showTab ? 'Cancel' : 'Edit profile';

  if (response) { console.log(response); }
  else if (error) { console.log(error); }

  const teachSclass = currentUser.teachSclass;
  const teachSubject = currentUser.teachSubject;
  const teachSchool = currentUser.school;

  const [name, setName] = useState(currentUser.name);
  const [email, setEmail] = useState(currentUser.email);
  const [password, setPassword] = useState("");

  const fields = password === "" ? { name, email } : { name, email, password };

  const submitHandler = (event) => {
    event.preventDefault();
    dispatch(updateUser(fields, currentUser._id, "Teacher"));
    setShowTab(false);
    setPassword("");
  };

  return (
    <Container maxWidth="md">
      <ProfileCard elevation={3}>
        <ProfileCardContent>
          <Box display="flex" justifyContent="center" mb={2}>
            <Avatar alt="Teacher Avatar" sx={{ width: 120, height: 120 }}>
              {String(currentUser.name).charAt(0)}
            </Avatar>
          </Box>
          <ProfileText variant="h5">Name: {currentUser.name}</ProfileText>
          <ProfileText variant="subtitle1">Email: {currentUser.email}</ProfileText>
          <ProfileText variant="subtitle1">Class: {teachSclass.sclassName}</ProfileText>
          <ProfileText variant="subtitle1">Subject: {teachSubject.subName}</ProfileText>
          <ProfileText variant="subtitle1">School: {teachSchool.schoolName}</ProfileText>
          <Button
            variant="contained"
            onClick={() => setShowTab(!showTab)}
            sx={{ marginTop: 2 }}
          >
            {showTab ? <KeyboardArrowUp /> : <KeyboardArrowDown />}
            {buttonText}
          </Button>
        </ProfileCardContent>
      </ProfileCard>
      <Collapse in={showTab} timeout="auto" unmountOnExit>
        <Card sx={{ marginTop: 3 }}>
          <CardContent>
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
          </CardContent>
        </Card>
      </Collapse>
    </Container>
  );
};

export default TeacherProfile;

const ProfileCard = styled(Card)`
  margin: 20px;
  border-radius: 10px;
`;

const ProfileCardContent = styled(CardContent)`
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const ProfileText = styled(Typography)`
  margin: 8px;
`;