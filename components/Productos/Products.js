import React, { useContext, useEffect } from 'react'
import ContentProduct from './ContentProduct';

import SideBar from './SideBar';


const Products = () => {

    return (
        <div className="sm:flex min-h-screen">
            <SideBar />
            <main className="sm:w-2/3 xl:w-4/5 sm:min-h-screen p-5 pl-10">
                <h1 className="text-4xl font-medium">Productos:</h1>
                <ContentProduct />
            </main>
        </div>
    )
}

export default Products
