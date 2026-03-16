import React, { useState } from 'react';
import ProductForm from './ProductForm';
import ProducTable from './ProducTable';

const ProductManagement = () => {

const [products,setProduct] = useState([]);

const handleAddProduct = newproduct => {

    const newProducts = [...products,newproduct];

    setProduct(newProducts)
}

    return (
        <div>
            <ProductForm handleAddProduct={handleAddProduct}></ProductForm>
            <ProducTable products={products}></ProducTable>
        </div>
    );
};

export default ProductManagement;