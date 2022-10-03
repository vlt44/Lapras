import React, {useState} from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Modal from '@mui/material/Modal';
import Input from '@mui/material/Input';
import Typography from '@mui/material/Typography';
import ProductTypes from './ProductTable';
import {modalStyle, modalBoxStyle, modalFieldsStyle, modalBtnsStyle, cancelBtnStyle} from './addProductModal.css'

type AddProductModalProps = {
    closeModal: (event: React.MouseEvent<HTMLButtonElement>) => void,
    setProductList: React.Dispatch<React.SetStateAction<[]>>,
    productList: typeof ProductTypes[]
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

        if (response.status === 201) {
            const newId = props.productList.length - 1 + 1

            const newEntry = {
                id: newId,
                name: nameInput,
                description: descriptionInput
            }
            const newProductList = [...props.productList, newEntry];
            props.setProductList(newProductList as any)
        }

        let e;
        props.closeModal(e as unknown as React.MouseEvent<HTMLButtonElement, MouseEvent>);
    };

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