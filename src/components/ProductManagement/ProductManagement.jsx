import React, { use, useState } from 'react';
import ProductForm from './ProductForm';
import ProductTable from './ProductTable';

const ProductManagement = () => {
    const [products, setProducts] = useState([]);
    const handleAddProduct = (newProduct) => {
        setProducts([...products, newProduct])
        setProducts([...products, newProduct])
    }
    // state jekhane sekhane casually handleAddProduct function ta pass kore dibo, jekhane product form ache, and product form er vitor e handleAddProduct function ta call kore dibo, and newProduct ta pass kore dibo, then product form er vitor e handleAddProduct function ta call korle newProduct ta productManagement component er vitor e products state er vitor e add hoye jabe, then product table er vitor e products state ta pass kore dibo, then product table er vitor e products state ta receive kore dibo, then product table er vitor e products state ta display kore dibo
    return (
        <div>
            <ProductForm handleAddProduct={handleAddProduct}></ProductForm>
            <ProductTable products={products}></ProductTable>
        </div>
    );
};

export default ProductManagement;