import styled from 'styled-components';
import { AppBar, Drawer } from '@mui/material';

export const StyledAppBar = styled(AppBar)`
  position: absolute;
  transition: width 300ms ease-in-out;
`;

export const StyledDrawer = styled(Drawer)`
  width: 240px;
  flex-shrink: 0;
`;

export const styles = {
    boxStyled: {
        backgroundColor: (theme) =>
            theme.palette.mode === 'light'
                ? theme.palette.grey[100]
                : theme.palette.grey[900],
        flexGrow: 1,
        height: '100vh',
        overflow: 'auto',
    },
    toolBarStyled: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'flex-end',
        px: [1],
    },
    drawerStyled: {
        display: "flex"
    },
    hideDrawer: {
        display: 'flex',
        '@media (max-width: 600px)': {
            display: 'none',
        },
    },
};