import React, {useState} from 'react';
import type { NextPage } from 'next';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import AddProductButton from './components/AddProductButton';
import AddProductModal from './components/AddProductModal';
import ProductTable, { ProductTypes } from '../pages/components/ProductTable';
import {headerBoxStyle, tableBoxStyle} from './index.css';

const Home: NextPage = () => {
  const [displayModal, setDisplayModal] = useState<boolean>(false);
  const [productList, setProductList] = useState<ProductTypes[]>([]);

  return (
    <Container maxWidth="lg">
      <Box
        sx={headerBoxStyle}
      >
        <Typography variant="h4" component="h1" gutterBottom>
          Lapras
        </Typography>
      </Box>

      <ProductTable
        setProductList={setProductList}
        productList={productList}
      />
      <Box
        sx={tableBoxStyle}
      >
        <AddProductButton
          handleClick={() => {setDisplayModal(true)}}
        />
        {displayModal &&
        <AddProductModal
          closeModal={() => {setDisplayModal(false)}}
          setProductList={setProductList}
          productList={productList}
        />
        }
      </Box>
    </Container>
  );
};

export default Home;