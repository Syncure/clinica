import React from 'react';
import Head from 'next/head';
import Header from './Header';
import Footer from './Footer/Footer';


const Layout = ({children}) => {
    return (
        <>
            <Head>
                <title>ODONTOTRENDS</title>
                <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/normalize/8.0.1/normalize.min.css" integrity="sha512-NhSC1YmyruXifcj/KFRWoC561YpHpc5Jtzgvbuzx5VozKpWvQ+4nXhPdFgmx8xqexRcpAglTj9sIBWINXa8x5w==" crossOrigin="anonymous" referrerPolicy="no-referrer" />
                <link src="https://cdnjs.cloudflare.com/ajax/libs/reactstrap/6.0.1/reactstrap.min.js"/>
                
                
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
                <link href="https://fonts.googleapis.com/css2?family=Roboto&display=swap" rel="stylesheet" />

    
            </Head>
               
                    
                    <Header />
                    <div className="block">      
                       {children}   
                    </div>
                    <Footer />
                  
                        
               
            
        </>
    )
}

export default Layout
