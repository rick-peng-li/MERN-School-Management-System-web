import { useState } from 'react';
import { useSelector } from 'react-redux';
import { styled, ThemeProvider, createTheme } from '@mui/material/styles';
import { CssBaseline, Drawer, AppBar, Toolbar, List, Typography, Divider, IconButton, Container } from '@mui/material';
import { Menu, ChevronLeft, Dashboard, Class, People, Book, ChatBubble, Logout } from '@mui/icons-material';
import { Link, Outlet } from 'react-router-dom';
import AccountMenu from '@/components/AccountMenu';

const drawerWidth = 240;

const Main = styled('main', { shouldForwardProp: (prop) => prop !== 'open' })(
  ({ theme, open }) => ({
    flexGrow: 1,
    padding: theme.spacing(3),
    transition: theme.transitions.create('margin', {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.leavingScreen,
    }),
    marginLeft: `-${drawerWidth}px`,
    ...(open && {
      transition: theme.transitions.create('margin', {
        easing: theme.transitions.easing.easeOut,
        duration: theme.transitions.duration.enteringScreen,
      }),
      marginLeft: 0,
    }),
  }),
);

const DrawerHeader = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  padding: theme.spacing(0, 1),
  ...theme.mixins.toolbar,
  justifyContent: 'flex-end',
}));

const AdminDashboard = () => {
  const [open, setOpen] = useState(true);
  const { currentUser } = useSelector((state) => state.user);

  const theme = createTheme({
    palette: {
      mode: 'light',
      primary: {
        main: '#1976d2',
      },
    },
  });

  return (
    <ThemeProvider theme={theme}>
      <div style={{ display: 'flex' }}>
        <CssBaseline />
        <AppBar position="fixed" open={open}>
          <Toolbar>
            <IconButton
              color="inherit"
              aria-label="open drawer"
              onClick={() => setOpen(!open)}
              edge="start"
              sx={{ mr: 2, ...(open && { display: 'none' }) }}
            >
              <Menu />
            </IconButton>
            <Typography variant="h6" noWrap component="div">
              {currentUser?.schoolName} - Admin Panel
            </Typography>
            <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 2 }}>
              <AccountMenu />
              <Link to="/logout">
                <IconButton color="inherit">
                  <Logout />
                </IconButton>
              </Link>
            </div>
          </Toolbar>
        </AppBar>
        <Drawer
          sx={{
            width: drawerWidth,
            flexShrink: 0,
            '& .MuiDrawer-paper': {
              width: drawerWidth,
              boxSizing: 'border-box',
            },
          }}
          variant="persistent"
          anchor="left"
          open={open}
        >
          <DrawerHeader>
            <IconButton onClick={() => setOpen(!open)}>
              <ChevronLeft />
            </IconButton>
          </DrawerHeader>
          <Divider />
          <List>
            <Link to="/Admin/dashboard" style={{ textDecoration: 'none', color: 'inherit' }}>
              <ListButton>
                <Dashboard />
                <Typography>Dashboard</Typography>
              </ListButton>
            </Link>
            <Link to="/Admin/profile" style={{ textDecoration: 'none', color: 'inherit' }}>
              <ListButton>
                <People />
                <Typography>Profile</Typography>
              </ListButton>
            </Link>
            <Link to="/Admin/classes" style={{ textDecoration: 'none', color: 'inherit' }}>
              <ListButton>
                <Class />
                <Typography>Classes</Typography>
              </ListButton>
            </Link>
            <Link to="/Admin/students" style={{ textDecoration: 'none', color: 'inherit' }}>
              <ListButton>
                <People />
                <Typography>Students</Typography>
              </ListButton>
            </Link>
            <Link to="/Admin/teachers" style={{ textDecoration: 'none', color: 'inherit' }}>
              <ListButton>
                <People />
                <Typography>Teachers</Typography>
              </ListButton>
            </Link>
            <Link to="/Admin/subjects" style={{ textDecoration: 'none', color: 'inherit' }}>
              <ListButton>
                <Book />
                <Typography>Subjects</Typography>
              </ListButton>
            </Link>
            <Link to="/Admin/notices" style={{ textDecoration: 'none', color: 'inherit' }}>
              <ListButton>
                <ChatBubble />
                <Typography>Notices</Typography>
              </ListButton>
            </Link>
            <Link to="/Admin/students/complains" style={{ textDecoration: 'none', color: 'inherit' }}>
              <ListButton>
                <ChatBubble />
                <Typography>Complains</Typography>
              </ListButton>
            </Link>
          </List>
        </Drawer>
        <Main open={open}>
          <DrawerHeader />
          <Container>
            <Outlet />
          </Container>
        </Main>
      </div>
    </ThemeProvider>
  );
};

const ListButton = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(2),
  padding: theme.spacing(2),
  cursor: 'pointer',
  '&:hover': {
    backgroundColor: theme.palette.action.hover,
  },
}));

export default AdminDashboard;