import React, {useState} from 'react';
import type { NextPage } from 'next';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import AddProductButton from './components/AddProductButton';
import AddProductModal from './components/AddProductModal';
import ProductTable from '../pages/components/ProductTable';

const Home: NextPage = () => {
  const [displayModal, setDisplayModal] = useState<boolean>(false);
  const [productList, setProductList] = useState([]);

  return (
    <Container maxWidth="lg">
      <Box
        sx={{
          my: 4,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
        }}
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
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'end',
          marginTop: "10px"
        }}
      >
        <AddProductButton
          handleClick={() => {setDisplayModal(true)}}
        />
        {displayModal &&
        <AddProductModal
          closeModal={() => {setDisplayModal(false)}}
          setProductList={setProductList}
        />
        }
      </Box>
    </Container>
  );
};

export default Home;
