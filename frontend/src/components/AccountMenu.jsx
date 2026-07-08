import { useState } from 'react';
import { Menu, MenuItem, Avatar } from '@mui/material';
import { useSelector } from 'react-redux';

const AccountMenu = () => {
  const [anchorEl, setAnchorEl] = useState(null);
  const { currentUser } = useSelector((state) => state.user);

  const handleMenu = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <>
      <Avatar
        onClick={handleMenu}
        sx={{ cursor: 'pointer' }}
        alt="User Avatar"
      >
        {currentUser?.name?.charAt(0)}
      </Avatar>
      <Menu
        id="menu-appbar"
        anchorEl={anchorEl}
        anchorOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
        keepMounted
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
        open={Boolean(anchorEl)}
        onClose={handleClose}
      >
        <MenuItem onClick={handleClose}>{currentUser?.name}</MenuItem>
        <MenuItem onClick={handleClose}>{currentUser?.email}</MenuItem>
      </Menu>
    </>
  );
};

export default AccountMenu;