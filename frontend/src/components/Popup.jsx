import { Button, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle } from '@mui/material';

const Popup = ({ message, showPopup, setShowPopup }) => {
  return (
    <Dialog
      open={showPopup}
      onClose={() => setShowPopup(false)}
      aria-labelledby="alert-dialog-title"
      aria-describedby="alert-dialog-description"
    >
      <DialogTitle id="alert-dialog-title">{"Alert"}</DialogTitle>
      <DialogContent>
        <DialogContentText id="alert-dialog-description">
          {message}
        </DialogContentText>
      </DialogContent>
      <DialogActions>
        <Button onClick={() => setShowPopup(false)} autoFocus>
          Ok
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default Popup;