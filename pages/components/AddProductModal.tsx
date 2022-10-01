import React from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Modal from '@mui/material/Modal';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';

type AddProductProps ={
    closeModal: (event: React.MouseEvent<HTMLButtonElement>) => void
}

function AddProductModal(props: AddProductProps) {
    const modalStyle = {
        display: 'block',
        position: 'absolute'
    }
    const modalBoxStyle = {
        display: 'flex',
        position: 'absolute',
        flexDirection: 'column',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: 600,
        bgcolor: 'background.paper',
        border: '5px solid #556cd6',
        boxShadow: 24,
        p: 4,
      };

      const modalBtnsStyle = {
        display: 'flex',
        justifyContent: 'end',
        marginTop: '10px',
        alignSelf: 'flex-end',
        marginRight: '2px'
      };

      const modalFieldsStyle = {
        display: 'flex',
        flexDirection: 'column',
        marginTop: '10px'
      };

      const cancelBtnStyle = {
        marginRight: 'inherit'
      }

    return (
        <Modal
            sx={modalStyle}
            open={true}
            onClose={props.closeModal}
            aria-labelledby="modal-modal-title"
            aria-describedby="modal-modal-description"
        >
            <Box sx={modalBoxStyle}>
                <Typography id="modal-modal-title" variant="h6" component="h2">
                    Create New Product
                </Typography>
                <div>
                    <TextField
                        sx={modalFieldsStyle}
                        label="Name"
                    />
                </div>
                <div>
                    <TextField
                        sx={modalFieldsStyle}
                        label="Description"
                    />
                </div>
                <div style={modalBtnsStyle}>
                    <Button
                        id="cancelBtn" 
                        variant="contained"
                        sx={cancelBtnStyle}
                        onClick={props.closeModal}
                    >
                        Cancel
                    </Button>
                    <Button 
                        variant="contained"
                    >
                        Save
                    </Button>
                </div>
            </Box>        
        </Modal>
    );
}

export default AddProductModal;