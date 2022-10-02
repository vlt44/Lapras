import React, {useState, useEffect} from 'react';
import Paper from '@mui/material/Paper';
import Table  from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';

export type ProductTypes = {
  id: number;
  name: string;
  description: string;
};

function ProductTable() {
  const [productList, setProductList] = useState([]);

  const fetchProducts = async () => {
      const response = await fetch('/api/products');
      const data = await response.json();
      setProductList(data);      
  };

  useEffect(() => {
    fetchProducts();
  }, [])

  return (
      <TableContainer component={Paper}>
      <Table sx={{ minWidth: 650 }} aria-label="simple table">
        <TableHead>
          <TableRow>
            <TableCell align="center">Product ID</TableCell>
            <TableCell align="center">Name</TableCell>
            <TableCell align="center">Description</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {productList.map((product: ProductTypes) => (
            <TableRow
              key={product.id}
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell align="center">{product.id}</TableCell>
              <TableCell align="center">{product.name}</TableCell>
              <TableCell align="center">{product.description}</TableCell>
            </TableRow>
           ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}

export default ProductTable;