import React, {useState} from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Modal from '@mui/material/Modal';
import Input from '@mui/material/Input';
import Typography from '@mui/material/Typography';

type AddProductModalProps = {
    closeModal: (event: React.MouseEvent<HTMLButtonElement>) => void,
    setProductList: React.Dispatch<React.SetStateAction<never[]>>
}

function AddProductModal(props: AddProductModalProps) {
    const [nameInput, setNameInput] = useState('');
    const [descriptionInput, setDescriptionInput] = useState('');

    const saveProduct = async () => {
        const response = await fetch('/api/products', {
            method: 'POST',
            headers: new Headers({'content-type': 'application/json'}),
            body: JSON.stringify({
                description: descriptionInput,
                name: nameInput
            })
        });

        props.setProductList
    };

    //Styling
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
        marginTop: '10px',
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
                    <Input
                        sx={modalFieldsStyle}
                        type="text"
                        placeholder="Name"
                        value={nameInput}
                        onChange={(event) => setNameInput(event.target.value)}
                    />
                </div>
                <div>
                    <Input
                        sx={modalFieldsStyle}
                        type="text"
                        placeholder="Description"
                        value={descriptionInput}
                        onChange={(event) => setDescriptionInput(event.target.value)}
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
                        onClick={() => saveProduct()}
                    >
                        Save
                    </Button>
                </div>
            </Box>        
        </Modal>
    );
}

export default AddProductModal;