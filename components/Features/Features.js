import React from 'react'
import FeaturesData from '../../db/FeatureData';
import FeaturesItems from './FeaturesItems';

const Features = () => {

    const items = FeaturesData;


    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 min-w-full justify-center items-center font-body">
            {
                items.map( item => (
                    <FeaturesItems 
                        key={item.id}
                        item={item}
                    />     
                ))
            }
        </div>
    )
}

export default Features
