import React, { useState } from 'react';
import NextLink from 'next/link';


const SideBarCategoria = () => {
    // sidebar open and close state
    const [ sidebar, setSidebar ] = useState(false);
    const handleSidebar = () => {
        setSidebar(!sidebar)
    }
    return (
        <>
        {/* navbar */}
            <div className="bg-blue-600 fixed flex h-14 inset-x-0 items-center justify-between px-4 shadow-lg text-white top-0">
                {/* navbar logo */}
                <div>
                    Not Science Lab
                </div>

                {/* navbar open sidebar button */}
                <button className="p-2 rounded-full transition hover:bg-blue-400" onClick={() => handleSidebar()}>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM9 15a1 1 0 011-1h6a1 1 0 110 2h-6a1 1 0 01-1-1z" clipRule="evenodd" />
                    </svg>
                </button>
            </div>


            {/* sidebar container */}
            <div>
                {/* sidebar overlay */}
                <div className={sidebar ? "bg-black cursor-pointer fixed inset-0 opacity-70 visible" : "hidden opacity-0"}>

                </div>
                {/* sidebar */}
                <div className={sidebar ? "bg-white duration-300 fixed inset-y-0 py-4 left-0 transition-left w-64" : "bg-white duration-500 fixed inset-y-0 py-4 -left-full transition-left w-64"}>
                    {/* sidebar clase button */}
                    <button className="absolute -right-8 p-1 rounded-full text-gray-500 top-4 transition hover:text-red-400" onClick={() => handleSidebar()}>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                    </svg>
                    </button>

                    {/* sidebar menu */}

                    <ul className="font-normal text-gray-500">
                        <li onClick={handleSidebar}>
                            <NextLink href="#">
                                {/* active item        */}
                                <a className="bg-gray-100 font-medium inline-flex px-4 py-2 transition w-full hover:bg-gray-100">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3" viewBox="0 0 20 20" fill="currentColor">
                                    <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
                                </svg>
                                    Home
                                </a>
                            </NextLink>  
                        </li>
                        <li onClick={handleSidebar}>
                            <NextLink href="#">
                                <a className="inline-flex px-4 py-2 transition w-full hover:bg-gray-100">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3" viewBox="0 0 20 20" fill="currentColor">
                                    <path d="M9 4.804A7.968 7.968 0 005.5 4c-1.255 0-2.443.29-3.5.804v10A7.969 7.969 0 015.5 14c1.669 0 3.218.51 4.5 1.385A7.962 7.962 0 0114.5 14c1.255 0 2.443.29 3.5.804v-10A7.968 7.968 0 0014.5 4c-1.255 0-2.443.29-3.5.804V12a1 1 0 11-2 0V4.804z" />
                                </svg>
                                    Blog
                                </a>
                            </NextLink>  
                        </li>
                        <li onClick={handleSidebar}>
                            <NextLink href="#">
                                <a className="inline-flex px-4 py-2 transition w-full hover:bg-gray-100">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3" viewBox="0 0 20 20" fill="currentColor">
                                    <path fill-rule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clip-rule="evenodd" />
                                </svg>
                                    Download
                                </a>
                            </NextLink>  
                        </li>
                        <li onClick={handleSidebar}>
                            <NextLink href="#">
                                <a className="inline-flex px-4 py-2 transition w-full hover:bg-gray-100">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3" viewBox="0 0 20 20" fill="currentColor">
                                    <path d="M2 5a2 2 0 012-2h7a2 2 0 012 2v4a2 2 0 01-2 2H9l-3 3v-3H4a2 2 0 01-2-2V5z" />
                                    <path d="M15 7v2a4 4 0 01-4 4H9.828l-1.766 1.767c.28.149.599.233.938.233h2l3 3v-3h2a2 2 0 002-2V9a2 2 0 00-2-2h-1z" />
                                </svg>
                                    Contact
                                </a>
                            </NextLink>  
                        </li>
                    </ul>
                </div>
            </div>
        </>
    )
}

export default SideBarCategoria
