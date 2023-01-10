import React, { useState } from 'react'
import SideBar from './SideBar';
import Head from 'next/head';
import HeaderProduct from './HeaderProduct';


const LayoutProducts = ({children}) => {
    const [ sidebar, setSidebar ] = useState(false);
    const handleSidebar = () => {
        setSidebar(!sidebar)
    }

    return (
        <div className='font-body'>
            <Head>
                <title>ODONTOTRENDS | Clínica Dental</title>
                <meta title="ODONTOTRENDS | Clínica Dental" />
                <meta name="description" content="En Odontotrends contamos con lo último en tecnología, con los mejores especialistas en odontología y nuestra prioridad es darle una atención de calidad y una experiencia inolvidable" />
                <meta name="viewport" content="initial-scale=1.0, width=device-width" />
                <meta property="og:title" content="ODONTOTRENDS | Clínica Dental" key="title" />
                <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/normalize/8.0.1/normalize.min.css" integrity="sha512-NhSC1YmyruXifcj/KFRWoC561YpHpc5Jtzgvbuzx5VozKpWvQ+4nXhPdFgmx8xqexRcpAglTj9sIBWINXa8x5w==" crossOrigin="anonymous" referrerPolicy="no-referrer" />
                <link src="https://cdnjs.cloudflare.com/ajax/libs/reactstrap/6.0.1/reactstrap.min.js"/>
            </Head>

            <HeaderProduct
                handleSidebar={handleSidebar}
            />
            <div>
                <SideBar 
                    sidebar={sidebar}
                />
            </div>
            <main className="font-body">
                <div className={sidebar? "w-full transition-left transform inset-y-1 duration-300 py-4 ml-3 sm:min-h-screen p-5 pl-10 mt-16" : "sm:mt-16 mt-0 transition duration-300 sm:w-2/3 xl:w-4/5 ml-auto sm:min-h-screen p-5 pl-10 py-4"}>
                    {children} 
                </div>
            </main>
        </div>
    )
}

export default LayoutProducts
