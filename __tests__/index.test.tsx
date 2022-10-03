import React from 'react';
import { shallow, mount } from 'enzyme';
import Home from '../pages/index';
import AddProductButton from '../pages/components/AddProductButton';
import ProductTable, { ProductTypes } from '../pages/components/ProductTable';

describe('Home', () => {
      const homeComponent = mount(<Home/>);
      const tableComponent = shallow(<ProductTable productList={[]} setProductList={function (value: React.SetStateAction<ProductTypes[]>): void {
        throw new Error('Function not implemented.');
      } } />);
    
    it('displays ProductTable', async () => {
        expect(tableComponent).toHaveLength(1);
    });

    it('displays AddProductButton', () => {})

    it('makes a GET request and sets data in table', () => {})

    it('AddProductButton opens AddProductModal when clicked', () => {})
 
});