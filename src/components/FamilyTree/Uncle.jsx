import React from 'react';
import Cousin from './Cousin';

const Uncle = () => {
    return (
        <div className='flex'>
            <h3>Uncle</h3>
            <Cousin name='Rafsan'></Cousin>
            <Cousin name='Japsha'></Cousin>
        </div>
    );
};

export default Uncle;