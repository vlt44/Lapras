import React from 'react';
import Box from '@mui/material/Box';
import Modal from '@mui/material/Modal';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';

function AddProductModal() {
    const style = {
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: 400,
        bgcolor: 'background.paper',
        border: '5px solid #556cd6',
        boxShadow: 24,
        p: 4,
      };

      const handleClose = () => {console.log("Close Modal")}
     
    return (
        <Modal
            open={false}
            onClose={handleClose}
            aria-labelledby="modal-modal-title"
            aria-describedby="modal-modal-description"
        >
            <Box sx={style}>
                <Typography id="modal-modal-title" variant="h6" component="h2">
                    Create New Product
                </Typography>
                <TextField
                    sx={{ mt: 2 }}
                    label="Name"
                />
                <TextField
                    sx={{ mt: 2 }}
                    label="Description"
                />
            </Box>
        </Modal>
    );
}

export default AddProductModal;