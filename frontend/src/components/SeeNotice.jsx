import { Card, CardContent, Typography } from '@mui/material';

const SeeNotice = ({ title, body }) => {
  return (
    <Card sx={{ marginBottom: 2 }}>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          {title}
        </Typography>
        <Typography variant="body1">
          {body}
        </Typography>
      </CardContent>
    </Card>
  );
};

export default SeeNotice;