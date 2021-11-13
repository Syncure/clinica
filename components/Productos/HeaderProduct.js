import React, { useContext } from 'react'
import Link from 'next/link';
import PedidoContext from '../../context/pedido/PedidoContext';

const HeaderProduct = ({handleSidebar}) => {
    const pedidoContext = useContext(PedidoContext);
    const { carrito } = pedidoContext;
    return (
        <header className=" bg-blueCustom z-50 fixed flex h-14 inset-x-0 items-center justify-between shadow-lg text-white top-0">
            <button className="p-2 rounded-full transition duration-700 ease-in-out hover:bg-greenCustom ml-2" onClick={handleSidebar}>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h7" />
            </svg>
            </button>

            <div className="flex justify-evenly items-center w-4/12">
                <Link href="/productos/checkout">
                    <a href="#" className="flex cursor-pointer">
                        <span>
                            {carrito.length}
                        </span>
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                        <p className="mt-1 ml-1">
                            Carrito
                        </p>
                    </a>
                </Link>
                <Link href="/productos">
                    <a href="#" className="flex">
                        
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                        <p className="mt-1 ml-1">
                            Menú
                        </p>
                    </a>
                </Link>
                <Link href="/">
                    <a href="#" className="flex">
                        
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                    </svg>
                        <p className="mt-1 ml-1">
                            Odontotrends
                        </p>
                    </a>
                </Link>
            </div>
            
    </header>
    )
}

export default HeaderProduct
