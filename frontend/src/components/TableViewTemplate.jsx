import { Box, Typography } from '@mui/material';

const TableViewTemplate = ({ title, children }) => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" gutterBottom>
        {title}
      </Typography>
      {children}
    </Box>
  );
};

export default TableViewTemplate;