import React from 'react';
import GrandPa from './GrandPa';
import './FamilyTree.css';
const FamilyTree = () => {
    const asset = 'diamond'
    return (
        <div>
            <div className="family-tree">
                <h2>Family Tree</h2>
                <GrandPa></GrandPa>
            </div>
        </div>
    );
};

export default FamilyTree;