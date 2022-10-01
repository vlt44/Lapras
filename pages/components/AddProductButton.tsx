import React from 'react';
import Button from '@mui/material/Button';

type AddProductButtonProps ={
    handleClick: () => void
}

function AddProductButton(props: AddProductButtonProps) {
     
    return (
        <Button 
            variant="contained"
            onClick={props.handleClick}
        >
          Add Product
        </Button>
    );
}

export default AddProductButton;