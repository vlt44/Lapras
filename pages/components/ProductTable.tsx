import React, {useState, useEffect} from 'react';
import Paper from '@mui/material/Paper';
import Table  from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import {tableStyle, tableRowStyle, tableCellStyle} from './productTable.css';

export type ProductTypes = {
  id: number;
  name: string;
  description: string;
};

type AddProductProps = {
  productList: ProductTypes[], 
  setProductList: React.Dispatch<React.SetStateAction<ProductTypes[]>>
}

function ProductTable(props: AddProductProps) {

  const fetchProducts = async () => {
      const response = await fetch('/api/products');
      const data = await response.json();
      props.setProductList(data as any);      
  };

  useEffect(() => {
    fetchProducts();
  },[])

  return (
      <TableContainer component={Paper}>
      <Table sx={tableStyle} aria-label="simple table">
        <TableHead>
          <TableRow>
            <TableCell sx={tableCellStyle}>Product ID</TableCell>
            <TableCell sx={tableCellStyle}>Name</TableCell>
            <TableCell sx={tableCellStyle}>Description</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {props.productList.length && props.productList.map((product: ProductTypes) => (
            <TableRow
              key={product.id}
              sx={tableRowStyle}
            >
              <TableCell sx={tableCellStyle}>{product.id}</TableCell>
              <TableCell sx={tableCellStyle}>{product.name}</TableCell>
              <TableCell sx={tableCellStyle}>{product.description}</TableCell>
            </TableRow>
           ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}

export default ProductTable;