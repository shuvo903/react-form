import React, { useState } from 'react';

const ProductForm = ({ handleAddProduct }) => {

    const [error, setError] = useState('')

    const handleProductSubmit = e => {

        e.preventDefault();

        const name = e.target.name.value;
        const price = e.target.price.value;
        const quntity = e.target.quntity.value;

        // console.log(name,price,quntity);

        if (name.length === 0) {
            setError('Please provide a product name')
            return
            
        }
        else if (price.length === 0) {
            setError('Please provide a Price')
            return
        }
        else if (price < 0) {
            setError('Please can not be negative')
            return
        }
        else if (quntity.length === 0) {
            setError('Please provide a quntity')
            return
        }
        else {
            setError('')

        }

        const newProduct = {
            name,
            price,
            quntity
        }

        // console.log(newProduct);

    

            handleAddProduct(newProduct)

    }

    return (
        <div>
            <h3>Add a Product</h3>
            <form onSubmit={handleProductSubmit}>
                <input type="text" name="name" placeholder='Product Name' />
                <br />
                <input type="text" name="price" placeholder='Product Price' />
                <br />
                <input type="text" name="quntity" placeholder='Product Quntity' />
                <br />
                <input type="submit" value='Submit' />
            </form>
            <p style={{ color: 'red' }}><small>{error}</small></p>

        </div>
    );
};

export default ProductForm;