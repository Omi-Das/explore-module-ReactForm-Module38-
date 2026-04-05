import React, { useState } from 'react';

const ProductForm = ({ handleAddProduct }) => {
    const [error, setError] =  useState('')
    const handleProductSubmit = (e) => {
        e.preventDefault();
        console.log(e.target)
        const name = e.target.name.value;
        const price = e.target.price.value;
        const quantity = e.target.quantity.value;
        // console.log(name, price, quantity)
        // validation
        if(name === 0){
   setError('Product name is required')
   return
        }
        else if(price.length === 0){
            setError('please provide a price')
            return
        }
        else if (price <0){
            setError('price can not be negative')
            return
        }
        else {
            setError('')
        }
        const newProduct = {
            name,
            price,
            quantity
        }
        console.log(newProduct)
          // console.log(name, price, quantity) er object formate e newProduct variable e store kore console a print korlam

           handleAddProduct(newProduct) // handleAddProduct function ta call kore newProduct ta pass kore dilam,

        //  if(!error){
        //      handleAddProduct(newProduct) // handleAddProduct function ta call kore newProduct ta pass kore dilam,
        //  } => eta bejal karon state declare korai asynchronous way te hobe not best practice tai return best option
    }
    return (
        <div>
            <h3>Add Product</h3>
            <form onSubmit={handleProductSubmit}>
                <input type="text" name="name" placeholder="Product Name" />
                <br />
                <input type="text" name="price"    placeholder="Product Price" />
                <br />
                <input type="text" name="quantity" placeholder="Product Quantity    " />
                <br />
                <input type="submit" value="Submit"  />
            </form>
            <p style={{color: 'red'}}><small>{error}</small></p>
        </div>
    );
};

export default ProductForm;