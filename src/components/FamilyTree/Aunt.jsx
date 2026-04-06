import React from 'react';
import Cousin from './Cousin';

const Aunt = () => {
    return (
        <div className='flex'>
            <h3>Aunt</h3>
            <Cousin name="Tom Tom"></Cousin>
            <Cousin name="Jo Jo"></Cousin>
        </div>
    );
};

export default Aunt;